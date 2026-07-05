document.addEventListener('DOMContentLoaded', function() {
  // Lógica para cambiar pestañas en la página de Tallas (Hombre/Mujer)
  const tabButtons = document.querySelectorAll('#tallaTabs .btn');
  const tabContents = document.querySelectorAll('.tab-content');

  if(tabButtons.length > 0) {
    tabButtons.forEach(button => {
      button.addEventListener('click', function() {
        // Remover clase active de todos
        tabButtons.forEach(btn => btn.classList.remove('active', 'bg-dark', 'text-white'));
        tabContents.forEach(content => content.classList.add('d-none'));
        
        // Agregar clase active al clickeado
        this.classList.add('active', 'bg-dark', 'text-white');
        const targetId = this.getAttribute('data-target');
        document.getElementById(targetId).classList.remove('d-none');
      });
    });
  }
});