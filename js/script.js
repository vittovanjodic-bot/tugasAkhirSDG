 const myForm = document.getElementById('myForm');
        const namaInput = document.getElementById('nama');
        const emailInput = document.getElementById('email');
        const namaError = document.getElementById('namaError');
        const emailError = document.getElementById('emailError');
        const formSuccess = document.getElementById('formSuccess');
        
       myForm.addEventListener('submit', function(event) {
            event.preventDefault(); // Mencegah form submit default

            let Valid = true;

            // Validasi nama
            if (namaInput.value.trim() === '') {
                namaError.textContent = 'Nama wajib diisi.';
                Valid = false;
            } else {
                namaError.textContent = '';
            }

            // Validasi email
            if (!email.value.includes('@')) {
                emailError.textContent = 'Email tidak valid.';
                Valid = false;
            } else {
                emailError.textContent = '';
            }

            // Jika semua validasi berhasil
            if (Valid) {
                formSuccess.textContent = 'Formulir berhasil dikirim!';
            }    
        });