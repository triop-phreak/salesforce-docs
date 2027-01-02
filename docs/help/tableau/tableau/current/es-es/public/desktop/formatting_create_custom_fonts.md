---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: aabb6901f340bb24584cccc858c1d7050c01986d32037e36ea6d0ee998011768
title: Usar fuentes personalizadas
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/formatting_create_custom_fonts.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/formatting_create_custom_fonts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e26d5f783940212f696fa5cc6f0f63673ac628ac69abc2a7fb1224393f83ef39
description: Use and publish custom fonts in Tableau visualizations and published workbooks.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Saltar al contenido principal](#main-content)

# Usar fuentes personalizadas

Tableau proporciona una serie de fuentes que puede usar en las visualizaciones, también su tipo de letra predeterminado: Tableau. Sin embargo, puede que quiera usar una fuente que no esté incluida. Por ejemplo, quizá quiera una fuente creada en exclusiva para la marca de su empresa.

Para usar una fuente personalizada en Tableau, el primer paso es instalarla en los equipos en los que se ejecuta Tableau. Esto incluye Tableau Desktop y, si publica en Tableau Server, todos los equipos en los que se ejecute Tableau Server.

> [!IMPORTANT]
> 
> **Importante**: Si una fuente especificada en Tableau Desktop no está instalada también en Tableau Server, Tableau Server la sustituye con una fuente predeterminada.

Para asegurarse de que Tableau Server pueda representar la fuente correctamente, compruebe que la fuente esté entre las que se instalan con la mayoría de los navegadores. Las fuentes de esta lista se denominan “web-safe” (seguras para Internet), como se detalla [aquí](https://www.cssfontstack.com/).

**Nota:** Si descarga un libro de trabajo desde Tableau Server, las fuentes personalizadas no se descargarán junto con el libro de trabajo.

Para obtener más información sobre cómo instalar fuentes, consulte los vínculos siguientes:

- [Cómo instalar o quitar fuentes en Windows](https://support.microsoft.com/es-es/kb/314960) (Microsoft Knowledge Base)
- [Principios básicos del Mac: Catálogo Tipográfico](https://support.apple.com/es-es/HT201749) (Soporte de Apple)

Una vez instalada, la fuente aparece en el panel Formato de Tableau Desktop, que permite cambiar las fuentes en los niveles de libro de trabajo y hoja de trabajo. Para obtener información detallada, consulte [Dar formato en el nivel del libro de trabajo](https://help.tableau.com/current/public/desktop/es-es/formatting_workbook.htm), [Dar formato en el nivel de la hoja de trabajo](https://help.tableau.com/current/public/desktop/es-es/formatting_worksheet.htm) y [Dar formato a texto y números](https://help.tableau.com/current/public/desktop/es-es/formatting_specific.htm).

## Publicar fuentes personalizadas

Para publicar correctamente un libro de trabajo con una fuente personalizada es preciso saber cómo interactúan el autor y el libro de trabajo publicado.

<table style="width: 100%;"><colgroup><col style="width: 50%;"><col></colgroup><tbody><tr><td><p><img src="https://help.tableau.com/current/public/desktop/es-es/Img/Font_Flow_2.png" alt="Un diagrama que ilustra las conexiones entre un servidor, un escritorio, un conector y Tableau."></p></td><td><h4>Flujo de trabajo de publicación de fuentes personalizadas</h4><ol style="list-style-type: upper-alpha;"><li value="1"><p>El libro de trabajo se crea en <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>.</p><p><span class="uicontrol">o</span></p></li><li value="2"><p>El libro de trabajo se crea mediante creación web.</p></li></ol><p><span class="uicontrol">después</span></p><ol style="list-style-type: upper-alpha;" start="3"><li value="3"><p>El libro de trabajo se publica en Tableau Server.</p><p><span class="uicontrol">o</span></p></li><li value="4"><p>El libro de trabajo se publica en Tableau Cloud.</p></li></ol></td></tr></tbody></table>

<table class="table--plain"><tbody><tr><td><h4>Si</h4></td><td><h4>Entonces</h4></td></tr><tr><td><p><span class="uicontrol">A</span>: el libro de trabajo se crea en <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>.</p></td><td><p>Puede utilizar en el libro de trabajo cualquier fuente instalada en el equipo.</p></td></tr><tr><td><p><span class="uicontrol">B</span>: el libro de trabajo se crea mediante creación web.</p></td><td><p>Solo las fuentes instaladas en Tableau Server o Tableau Cloud están operativas cuando se da formato al texto.</p></td></tr><tr><td><p><span class="uicontrol">C</span>: el libro de trabajo se publica en Tableau Server.</p></td><td><p>Cualquier fuente personalizada debe estar instalada en todos los nodos del servidor.</p><p>Si la fuente no está instalada en Tableau Server, se la reemplazará por otra cuando se publique.</p></td></tr><tr><td><p><span class="uicontrol">D</span>: el libro de trabajo se publica en Tableau Cloud.</p></td><td><p>Solo aparecerán las fuentes compatibles con Tableau Cloud.</p><p>Cualquier fuente no admitida en el libro de trabajo se reemplazará por otra cuando se publique. Para obtener una lista de las fuentes admitidas, consulte <a href="https://help.salesforce.com/s/articleView?id=001472975&amp;type=1" target="_blank">Base de conocimientos: Las fuentes no tienen el aspecto esperado</a>.</p></td></tr></tbody></table>

### Solucionar problemas de fuentes personalizadas en libros de trabajo publicados

Una vez publicado un libro de trabajo, cualquiera que lo vea deberá tener las fuentes personalizadas instaladas en su equipo. Por esta razón es recomendable limitar las fuentes a las incluidas en Tableau o en el conjunto de fuentes seguras para Internet.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Shaded-NoBorder.css');" class="TableStyle-Shaded-NoBorder" cellspacing="0"><colgroup><col class="Column-Column1"><col class="Column-Column1"></colgroup><thead><tr class="Head-Header1"><th class="HeadE-Column1-Header1"><h3 is="heading-item" :level="3" id="problema">Problema</h3></th><th class="HeadD-Column1-Header1"><h3 is="heading-item" :level="3" id="posible-solución">Posible solución</h3></th></tr></thead><tbody><tr class="Body-Body1"><td class="BodyE-Column1-Body1"><p>Algunas fuentes son precisas en la vista, pero otras no.</p></td><td class="BodyD-Column1-Body1">Cuando una vista tiene muchas marcas, el servidor las renderiza por su lado y las muestra como una imagen estática. El resultado puede ser que algunas fuentes de la vista parezcan inconsistentes con las demás. Para resolver este problema, reduzca el número de marcas por vista.</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2"><p>El espaciado de la fuente parece diferente para distintos espectadores.</p></td><td class="BodyD-Column1-Body2">Si el espectador tiene la fuente personalizada instalada en su equipo, la fuente se mostrará con precisión. Sin embargo, cada navegador utiliza un método ligeramente diferente para renderizar las fuentes, por lo que cabe esperar pequeñas diferencias en las fuentes entre navegadores.</td></tr><tr class="Body-Body1"><td class="BodyB-Column1-Body1"><p>Aparece una fuente diferente para los espectadores.</p></td><td class="BodyA-Column1-Body1">Si el espectador no tiene la fuente personalizada instalada en su equipo, cualquier fuente no instalada que aparezca en el libro de trabajo se reemplazará por otra seleccionada por el navegador.</td></tr></tbody></table>