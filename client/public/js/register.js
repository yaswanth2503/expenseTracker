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

$('#togglePwd1').on('click', function () {
	const pwd = $('#password');
	const isText = pwd.attr('type') === 'text';
	pwd.attr('type', isText ? 'password' : 'text');
	$('#eyeIcon1').toggleClass('bi-eye bi-eye-slash');
});

$('#togglePwd2').on('click', function () {
	const pwd = $('#confirmPassword');
	const isText = pwd.attr('type') === 'text';
	pwd.attr('type', isText ? 'password' : 'text');
	$('#eyeIcon2').toggleClass('bi-eye bi-eye-slash');
});

$('#password').on('input', function () {
	const val = $(this).val();
	let score = 0;
	if (val.length >= 8) score++;
	if (/[A-Z]/.test(val)) score++;
	if (/[0-9]/.test(val)) score++;
	if (/[^A-Za-z0-9]/.test(val)) score++;

	const widths = ['0%', '25%', '50%', '75%', '100%'];
	const colors = ['', '#e74c3c', '#f39c12', '#2ecc71', '#00b894'];
	const labels = ['', 'Weak', 'Fair', 'Good', 'Strong'];

	$('#strengthFill').css({ width: widths[score], background: colors[score] });
	$('#strengthLabel').text(val.length > 0 ? labels[score] : '').css('color', colors[score]);
});

$('#registerForm').on('submit', function (e) {
	e.preventDefault();

	const name = $('#name').val().trim();
	const email = $('#email').val().trim();
	const password = $('#password').val();
	const confirmPassword = $('#confirmPassword').val();
	const terms = $('#terms').is(':checked');
	let valid = true;

	$('#name-error, #email-error, #password-error, #confirm-error, #terms-error').text('');

	if (!name) {
		$('#name-error').text('Full name is required.');
		valid = false;
	}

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
	} else if (password.length < 8) {
		$('#password-error').text('Password must be at least 8 characters.');
		valid = false;
	}

	if (!confirmPassword) {
		$('#confirm-error').text('Please confirm your password.');
		valid = false;
	} else if (password !== confirmPassword) {
		$('#confirm-error').text('Passwords do not match.');
		valid = false;
	}

	if (!terms) {
		$('#terms-error').text('You must agree to the terms of service.');
		valid = false;
	}

	if (!valid) return;

	const btn = $(this).find('button[type=submit]');
	btn.prop('disabled', true).html('<span class="spinner-border spinner-border-sm me-2"></span>Creating account...');

	setTimeout(() => {
		showToast('success', 'Account created successfully! Redirecting to login...');
		btn.prop('disabled', false).html('<i class="bi bi-person-check me-2"></i>Create Account');
		setTimeout(() => {
			window.location.href = 'login.html'; // Redirect to login after register
		}, 1500);
	}, 1500);
});

$('#registerForm').on('submit', function (e) {

	e.preventDefault();

	const name = $('#name').val().trim();
	const email = $('#email').val().trim();
	const password = $('#password').val().trim();

	let valid = true;

	$('.error').text('');

	if (!name) {
		$('#name-error').text('Name is required');
		valid = false;
	}

	if (!email) {
		$('#email-error').text('Email is required');
		valid = false;
	}

	if (!password) {
		$('#password-error').text('Password is required');
		valid = false;
	}

	if (!valid) return;

	const btn = $(this).find('button[type=submit]');

	btn.prop('disabled', true)
		.html('<span class="spinner-border spinner-border-sm me-2"></span>Creating Account...');

	$.ajax({

		url: 'http://localhost:5000/api/auth/register',
		method: 'POST',
		contentType: 'application/json',

		data: JSON.stringify({
			name,
			email,
			password
		}),

		success: function (response) {

			showToast(
				'success',
				'Registration successful. Please login.'
			);

			$('#registerForm')[0].reset();

			setTimeout(() => {
				window.location.href = 'login.html';
			}, 1500);

		},

		error: function (xhr) {

			showToast(
				'error',
				xhr.responseJSON?.message || 'Registration failed'
			);

		},

		complete: function () {

			btn.prop('disabled', false)
				.html('Register');

		}
	});

});