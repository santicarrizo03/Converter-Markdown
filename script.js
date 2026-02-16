function convertMarkdown() {
  const markdownInput = document.getElementById('markdown-input');
  const htmlOutput = document.getElementById('html-output');
  const preview = document.getElementById('preview');
  let text = markdownInput.value;

  // Encabezados (h1, h2, h3)
  text = text.replace(/^\s*### (.+)$/gm, '<h3>$1</h3>');
  text = text.replace(/^\s*## (.+)$/gm, '<h2>$1</h2>');
  text = text.replace(/^\s*# (.+)$/gm, '<h1>$1</h1>');

  // Citas
  text = text.replace(/^\s*> ?(.+)$/gm, '<blockquote>$1</blockquote>');

  // Imágenes
  text = text.replace(/!\[(.*?)\]\((.*?)\)/g, '<img alt="$1" src="$2">');

  // Enlaces
  text = text.replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2">$1</a>');

  // Negrita (** o __)
  text = text.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  text = text.replace(/__(.+?)__/g, '<strong>$1</strong>');

  // Cursiva (* o _), solo si no está rodeado de otro * o _ (para evitar conflicto con negrita)
  text = text.replace(/(?<!\*)\*(?!\*)(.+?)(?<!\*)\*(?!\*)/g, '<em>$1</em>');
  text = text.replace(/(?<!_)_(?!_)(.+?)(?<!_)_(?!_)/g, '<em>$1</em>');

  // Mostrar HTML como texto en html-output
  htmlOutput.textContent = text;
  // Renderizar HTML en preview
  preview.innerHTML = text;

  return text;
}

// Evento input
const markdownInput = document.getElementById('markdown-input');
if (markdownInput) {
  markdownInput.addEventListener('input', convertMarkdown);
  convertMarkdown(); // Inicializar con el contenido actual
}