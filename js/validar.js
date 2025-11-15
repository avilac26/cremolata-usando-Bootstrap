// Ejemplo de JavaScript de inicio para deshabilitar el envío de formularios si hay campos no válidos
            (function() {
            'use strict';
            window.addEventListener('load', function() {
                // Obtener todos los formularios para validación
                var forms = document.getElementsByClassName('needs-validation');
                // Bucle de validación y evitar el envío
                var validation = Array.prototype.filter.call(forms, function(form) {
                form.addEventListener('submit', function(event) {
                    if (form.checkValidity() === false) {
                    event.preventDefault();
                    event.stopPropagation();
                    }
                    form.classList.add('was-validated');
                }, false);
                });
            }, false);
            })();