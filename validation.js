class FormValidator {
    constructor() {
        this.form = document.getElementById('registrationForm');
        this.fields = {
            firstName: {
                element: document.getElementById('firstName'),
                pattern: /^[A-Za-z]{2,50}$/,  // Fixed pattern - removed the "1"
                errorMsg: 'First name must contain only letters (2-50 characters)'
            }
        };

        this.init();
    }

    init() {
        this.setupEventListeners();
        this.setupFormReset();
    }

    setupEventListeners() {
        Object.keys(this.fields).forEach(fieldName => {
            const field = this.fields[fieldName].element;

            // Validate on blur (when user leaves the field)
            field.addEventListener('blur', () => this.validateField(fieldName));

            // Clear validation state on input
            field.addEventListener('input', () => {
                this.clearFieldError(fieldName);
            });
        });

        // Handle form submission
        this.form.addEventListener('submit', (e) => this.handleSubmit(e));
    }

    setupFormReset() {
        const resetBtn = this.form.querySelector('button[type="reset"]');
        resetBtn.addEventListener('click', () => {
            setTimeout(() => {
                this.clearAllErrors();
            }, 10);
        });
    }

    validateField(fieldName) {
        const field = this.fields[fieldName];
        const value = field.element.value.trim();

        // Check if field is empty
        if (!value) {
            this.showError(fieldName, 'This field is required');
            return false;
        }

        // Check if field matches pattern
        if (!field.pattern.test(value)) {
            this.showError(fieldName, field.errorMsg);
            return false;
        }

        // Field is valid
        this.showSuccess(fieldName);
        return true;
    }

    showError(fieldName, message) {
        const field = this.fields[fieldName].element;
        const errorElement = document.getElementById(`${fieldName}Error`);
        const validationIcon = field.parentNode.querySelector('.validation-icon');

        // Add Bootstrap invalid class
        field.classList.remove('is-valid');
        field.classList.add('is-invalid');

        // Show error message
        if (errorElement) {
            errorElement.textContent = message;
        }

        // Show error icon
        if (validationIcon) {
            validationIcon.className = 'bi bi-x-circle-fill validation-icon text-danger';
            validationIcon.style.display = 'block';
        }
    }

    showSuccess(fieldName) {
        const field = this.fields[fieldName].element;
        const validationIcon = field.parentNode.querySelector('.validation-icon');

        // Add Bootstrap valid class
        field.classList.remove('is-invalid');
        field.classList.add('is-valid');

        // Show success icon
        if (validationIcon) {
            validationIcon.className = 'bi bi-check-circle-fill validation-icon text-success';
            validationIcon.style.display = 'block';
        }
    }

    clearFieldError(fieldName) {
        const field = this.fields[fieldName].element;
        const validationIcon = field.parentNode.querySelector('.validation-icon');

        // Remove Bootstrap validation classes
        field.classList.remove('is-invalid', 'is-valid');

        // Hide validation icon
        if (validationIcon) {
            validationIcon.style.display = 'none';
        }
    }

    clearAllErrors() {
        Object.keys(this.fields).forEach(fieldName => {
            this.clearFieldError(fieldName);
        });
    }

    handleSubmit(e) {
        e.preventDefault();

        let isValid = true;

        // Validate all fields
        Object.keys(this.fields).forEach(fieldName => {
            if (!this.validateField(fieldName)) {
                isValid = false;
            }
        });

        if (isValid) {
            this.showSuccessMessage();
            this.simulateFormSubmission();
        } else {
            // Scroll to form if there are errors
            this.form.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }

    showSuccessMessage() {
        // Create a temporary success alert
        const alertDiv = document.createElement('div');
        alertDiv.className = 'alert alert-success alert-dismissible fade show mt-3';
        alertDiv.innerHTML = `
            <i class="bi bi-check-circle-fill me-2"></i>
            Form submitted successfully!
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        `;

        // Insert after the form
        this.form.parentNode.insertBefore(alertDiv, this.form.nextSibling);

        // Auto-hide after 5 seconds
        setTimeout(() => {
            if (alertDiv.parentNode) {
                alertDiv.remove();
            }
        }, 5000);
    }

    simulateFormSubmission() {
        const submitBtn = document.getElementById('submitBtn');
        const originalContent = submitBtn.innerHTML;

        // Show loading state
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Processing...';

        // Simulate processing time
        setTimeout(() => {
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalContent;
            // Don't reset form - let success message show
        }, 2000);
    }
}

// Initialize the form validator when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new FormValidator();

    console.log('Bootstrap Form Validator initialized!');
    console.log('Current features:');
    console.log('- First Name field validation with RegEx pattern');
    console.log('- Real-time validation feedback');
    console.log('- Bootstrap styling integration');
    console.log('- Form submission simulation');
});