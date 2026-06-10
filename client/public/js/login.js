function showToast(type, message) {
	const bg = type === 'success' ? 'alert-success' : type === 'error' ? 'alert-danger' : 'alert-info';
	const icon = type === 'success' ? 'bi-check-circle-fill' : type === 'error' ? 'bi-x-circle-fill' : 'bi-info-circle-fill';
	const html = `
		<div class="alert ${bg} d-flex align-items-center gap-2 py-2 px-3 mb-3" role="alert" style="border-radius:10px; font-size:14px;">
			<i class="bi ${icon}"></i> ${message}
		</div>`;
	$('#toast-box').html(html);
	setTimeout(() => $('#toast-box').html(''), 4000);
}

$('#togglePwd').on('click', function () {
	const pwd = $('#password');
	const isText = pwd.attr('type') === 'text';
	pwd.attr('type', isText ? 'password' : 'text');
	$('#eyeIcon').toggleClass('bi-eye bi-eye-slash');
});

$('#forgotLink').on('click', function (e) {
	e.preventDefault();
	showToast('info', 'Password reset link sent to your email.');
});

$('#loginForm').on('submit', function (e) {
	e.preventDefault();

	const email = $('#email').val().trim();
	const password = $('#password').val().trim();
	let valid = true;

	$('#email-error').text('');
	$('#password-error').text('');

	if (!email) {
		$('#email-error').text('Email is required.');
		valid = false;
	} else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
		$('#email-error').text('Enter a valid email address.');
		valid = false;
	}

	if (!password) {
		$('#password-error').text('Password is required.');
		valid = false;
	}

	if (!valid) return;

	const btn = $(this).find('button[type=submit]');
	btn.prop('disabled', true).html('<span class="spinner-border spinner-border-sm me-2"></span>Signing in...');

	setTimeout(() => {
		showToast('success', 'Login successful! Redirecting to dashboard...');
		btn.prop('disabled', false).html('<i class="bi bi-box-arrow-in-right me-2"></i>Sign In');
		// window.location.href = '/dashboard'; // Uncomment for real redirect
	}, 1500);
});

$('#loginForm').on('submit', function (e) {
	e.preventDefault();

	const email = $('#email').val().trim();
	const password = $('#password').val().trim();

	let valid = true;

	$('#email-error').text('');
	$('#password-error').text('');

	if (!email) {
		$('#email-error').text('Email is required.');
		valid = false;
	}

	if (!password) {
		$('#password-error').text('Password is required.');
		valid = false;
	}

	if (!valid) return;

	const btn = $(this).find('button[type=submit]');

	btn.prop('disabled', true)
		.html('<span class="spinner-border spinner-border-sm me-2"></span>Signing in...');

	$.ajax({
		url: 'http://localhost:5000/api/auth/login',
		method: 'POST',
		contentType: 'application/json',
		data: JSON.stringify({
			email,
			password
		}),

		success: function (response) {

			localStorage.setItem('token', response.token);
			localStorage.setItem('role', response.role);

			showToast('success', 'Login successful');

			setTimeout(() => {

				if (response.role === 'ADMIN') {
					window.location.href = '/views/admin-dashboard.html';
				} else {
					window.location.href = '/views/user-dashboard.html';
				}

			}, 1000);
		},

		error: function (xhr) {

			showToast(
				'error',
				xhr.responseJSON?.message || 'Login failed'
			);

		},

		complete: function () {

			btn.prop('disabled', false)
				.html('<i class="bi bi-box-arrow-in-right me-2"></i>Sign In');

		}
	});
});