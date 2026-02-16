## 📋 Consignas del Proyecto — Convertidor de Markdown a HTML

Construye una aplicación **Convertidor de Markdown a HTML** funcionalmente similar al proyecto de ejemplo.
Intenta **no copiarlo**, dale tu propio estilo personal.

**Markdown** es un lenguaje de marcado utilizado para agregar formato a documentos de texto plano.

Para este laboratorio, el **HTML y CSS ya están proporcionados**. Tu tarea es usar **JavaScript** para completar la aplicación de modo que pueda convertir construcciones básicas de Markdown en elementos HTML.

> Nota: El resultado final no será un convertidor completo de Markdown, pero puedes agregar funcionalidades extra si lo deseas.

---

## 🎯 Objetivo

Cumplir las siguientes historias de usuario y lograr que todas las pruebas pasen para completar el laboratorio.

---

## ✅ Historias de Usuario

1. Debes tener una función llamada **`convertMarkdown`** que **no reciba parámetros**.

2. La función `convertMarkdown` debe usar **expresiones regulares (RegEx)** para convertir el texto Markdown ingresado en `#markdown-input` a HTML y devolver un **string** con el código HTML resultante.

3. La función debe convertir encabezados Markdown en sus etiquetas HTML correspondientes:

   * `#` → `<h1>`
   * `##` → `<h2>`
   * `###` → `<h3>`

   ⚠️ Los `#` deben estar al **inicio de la línea** (puede haber espacios antes, pero ningún otro carácter).

4. Debe convertir texto en **negrita** a elementos `<strong>`.

   Markdown válido:

   ```
   **texto**
   __texto__
   ```

5. Debe convertir texto en *cursiva* a elementos `<em>`.

   Markdown válido:

   ```
   *texto*
   _texto_
   ```

6. Debe convertir imágenes en elementos `<img>`.

   Sintaxis Markdown:

   ```
   ![texto-alt](ruta-imagen)
   ```

   Resultado HTML:

   ```html
   <img alt="texto-alt" src="ruta-imagen">
   ```

7. Debe convertir enlaces en elementos `<a>`.

   Sintaxis Markdown:

   ```
   [texto del link](URL)
   ```

   Resultado HTML:

   ```html
   <a href="URL">texto del link</a>
   ```

8. Debe convertir citas en elementos `<blockquote>`.

   Sintaxis Markdown:

   ```
   > cita
   ```

   El símbolo `>` debe estar al inicio de la línea (pueden existir espacios antes, pero ningún otro carácter).

9. Cuando escribas texto dentro de `#markdown-input`, el HTML generado por `convertMarkdown` debe mostrarse como **código HTML sin procesar** dentro de `#html-output`.

10. Cuando escribas texto dentro de `#markdown-input`, el HTML generado también debe **renderizarse visualmente** dentro de `#preview`.

11. Debes trabajar utilizando el evento **`input`**.

---

## 📊 Tabla de Conversión Esperada

| Markdown                | HTML                             |
| ----------------------- | -------------------------------- |
| `# heading 1`           | `<h1>heading 1</h1>`             |
| `## heading 2`          | `<h2>heading 2</h2>`             |
| `### heading 3`         | `<h3>heading 3</h3>`             |
| `**bold**` o `__bold__` | `<strong>bold</strong>`          |
| `*italic*` o `_italic_` | `<em>italic</em>`                |
| `![alt](src)`           | `<img alt="alt" src="src">`      |
| `[text](url)`           | `<a href="url">text</a>`         |
| `> quote`               | `<blockquote>quote</blockquote>` |

---

## ⚠️ Importante

Asegúrate de enlazar correctamente tu archivo **JavaScript** dentro del HTML:

```html
<script src="script.js"></script>
```
