---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 92f084cd8f16615102754e658df4a6ea7d1dbb1a5307fdc014ad6989014ccba3
title: Configurar el componente web Lightning de Tableau View
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/lwc_tableau_view.md
canonical_url: https://help.tableau.com/current/online/es-es/lwc_tableau_view.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 769e04726c2322f3dd588302f52cd326613cdbc9b8580d3f1de2614dfc862e60
description: Configure a Tableau View Lightning web component on Salesforce Lightning pages.
products:
  - Tableau Cloud
  - Tableau Server
---
[Saltar al contenido principal](#main-content)

# Configurar el componente web Lightning de Tableau View

El componente web Lightning (LWC) de Tableau View permite a los clientes de Salesforce arrastrar y soltar vistas integradas de Tableau desde Tableau Cloud o Tableau Server en las páginas de Salesforce Lightning. El LWC de Tableau View admite la inserción en las páginas Aplicación, Inicio y Registro, así como con las páginas de Experience Cloud.

Para ver las instrucciones sobre cómo activar un LWC de Tableau, agregar una URL de confianza, configurar la autenticación integrada y la asignación de host y agregar un componente a una página de Lightning, consulte [Configurar los componentes web Lightning](https://help.tableau.com/current/online/es-es/lwc_seamless_auth.htm).

Cuando haya agregado el LWC de Tableau View a su página de Lightning, configure los campos del componente.

Campo del componenteDescripción<table class="table--plain"><colgroup><col></colgroup><colgroup><col></colgroup><tbody><tr><td><strong>Campo del componente</strong></td><td><strong>Descripción</strong></td></tr><tr><td>URL for the Tableau view (URL de la vista de Tableau)</td><td><p>Este campo es obligatorio. Introduzca la URL de la vista de Tableau que desea insertar.</p><p>Para ver la URL, abra una nueva pestaña y busque la vista de Tableau que desea insertar. Seleccione <span class="uicontrol">Compartir</span> y, a continuación, seleccione <span class="uicontrol">Copiar enlace</span>.</p><p><strong>Nota:</strong> La URL debe pertenecer una vista, no a un libro de trabajo.</p></td></tr><tr><td>Habilitar Inicio de sesión único</td><td>Es necesario marcar esta casilla si utiliza la autenticación basada en tokens.</td></tr><tr><td>Site ID (ID de sitio)</td><td>Este campo es obligatorio para la autenticación integrada si no se ha especificado una asignación de host para la URL utilizada en el campo <span class="uicontrol">Tableau view (Vista de Tableau)</span>. Si se ha especificado una asignación de host para el sitio de Tableau, se ignora el contenido de este campo.</td></tr><tr><td>Show Tabs (Mostrar pestañas)</td><td>Marque la casilla si desea mostrar las pestañas.</td></tr><tr><td>Show Toolbar (Mostrar barra de herramientas)</td><td>Marque la casilla si desea mostrar la barra de herramientas.</td></tr><tr><td>Height (Altura)</td><td>La altura en píxeles.</td></tr><tr><td>Custom Query Parameters (Parámetros de consulta personalizados)</td><td>Se utiliza para añadir parámetros personalizados y para realizar un filtrado estático de la vista. Debe introducirse con la forma NombreDeCampo=ValorDeCampo (por ejemplo, Fabricante=3M o Región=Norte).</td></tr><tr><td>Nombres de definición de UAF</td><td><strong>Páginas de aplicación, inicio y registro</strong><p>Seleccione entre las definiciones de reclamos de UAF configuradas en la configuración de Definición de reclamos de UAF de Tableau.</p><p>Para agregar una definición:</p><ol><li value="1"><p>Haga clic en <span class="uicontrol">Seleccionar…</span></p></li><li value="2"><p>Utilice las flechas para mover las definiciones disponibles al campo <span class="uicontrol">Seleccionado</span>.</p></li><li value="3"><p>Seleccione <span class="uicontrol">Aceptar</span>.</p></li></ol><p><strong>Páginas de Experience Cloud</strong></p><p>Introduzca una lista separada por comas de nombres de definiciones de reclamaciones de UAF. Para copiar nombres de definiciones, desde la aplicación Salesforce, vaya hasta la página de configuración de <span class="uicontrol">Definición de reclamaciones de UAF de Tableau</span> y seleccione <span class="uicontrol">Copiar</span>.</p></td></tr><tr><td>Debug Mode (Modo de depuración)</td><td>Marque la casilla para activar el modo de depuración.</td></tr><tr><td>Force refresh toggle (Forzar alternancia de actualización)</td><td>Cuando necesite solucionar un problema, puede alternar esta casilla de verificación para actualizar solo este componente en lugar de actualizar toda la página Generador de aplicaciones Lightning o todos los componentes de la página de Lightning.</td></tr><tr><td>Set Component Visibility: Filters (Establecer visibilidad del componente: Filtros)</td><td><p>Cree filtros para establecer cuándo se mostrará el componente. Por ejemplo, puede filtrar por un usuario, una serie de permisos o un factor de forma del dispositivo específicos.</p><p>Para agregar un filtro:</p><ol><li value="1">Seleccione <span class="uicontrol">Add Filter (Añadir filtro)</span>.</li><li value="2">Elija <span class="uicontrol">Seleccionar </span>para establecer el campo que desea utilizar como filtro.</li><li value="3">Complete la selección y luego haga clic en <span class="uicontrol">Done (Listo)</span>.</li><li value="4">Seleccione <span class="uicontrol">Done (Listo)</span> para guardar los cambios.</li></ol><p><strong>Importante</strong>:&nbsp;Debe escribir los nombres de los campos tal como están definidos en la fuente de datos. Por ejemplo, si la fuente de datos está en inglés, pero los campos de la fuente de datos están traducidos al japonés para un usuario, el usuario debe escribir el nombre del campo original en inglés.</p></td></tr></tbody></table>

### Campos disponibles únicamente en las páginas Record (Registro)

Los siguientes campos permiten filtrar dinámicamente hasta dos campos. Por ejemplo, puede filtrar por “ID de cuenta” usando la casilla de verificación y por “Estado/Provincia” usando los filtros avanzados.

Campo del componenteDescripción

<table class="table--plain"><colgroup><col></colgroup><colgroup><col></colgroup><tbody><tr><td><strong>Campo del componente</strong></td><td><strong>Descripción</strong></td></tr><tr><td>Filtrar por ID de registro</td><td>Se utiliza para realizar un filtrado dinámico de la vista mediante el ID de registro. El nombre del campo de la fuente de datos utilizada en la vista debe coincidir con el formato “ID de tipo de registro”, y distingue entre mayúsculas y minúsculas. Por ejemplo, si la página de Lightning contiene Registros de cuenta, el nombre del campo de la vista debe ser “ID de cuenta”.</td></tr><tr><td>Nombre del filtro dinámico de Tableau</td><td>Se utiliza para realizar un filtrado dinámico utilizando un campo específico del registro actual. Introduzca el nombre del campo en la fuente de datos de la vista.</td></tr><tr><td>Valor de filtro dinámico de Salesforce</td><td>Se utiliza para realizar un filtrado dinámico utilizando un campo específico del registro actual. Seleccione el campo correspondiente en el registro de Salesforce.</td></tr></tbody></table>

## Solución de problemas del componente de Tableau View

En la página que contiene el componente web Lightning de Tableau View, seleccione el icono en forma de engranaje y luego seleccione Edit Page (Editar página).

1. Haga clic en el componente web Lightning de Tableau View para abrir el editor de propiedades.
2. Asegúrese de que el campo **URL for the Tableau view** (**URL de la vista de Tableau**) contiene una URL válida correspondiente a una vista de Tableau (no a un libro de trabajo). Abra el cuadro de diálogo Compartir de una vista de Tableau y luego elija Copiar enlace.
3. La casilla de verificación de Habilitar Inicio de sesión único debe estar seleccionada.
4. Compruebe el campo Site ID (ID de sitio) si no se ha guardado ninguna asignación de host para este sitio. **Nota**: El campo ID de sitio se ignorará si se define una asignación de host para el sitio.

- Para Tableau Cloud, el campo debe completarse con el ID del sitio copiado del cuadro de diálogo Compartir de la vista de Tableau insertada.
- Para Tableau Server, el campo debe estar vacío.

Para obtener más información y consejos sobre la solución de problemas de otros LWC y la autenticación integrada de Tableau, consulte [Configurar los componentes web Lightning de Tableau](https://help.tableau.com/current/online/es-es/lwc_seamless_auth.htm).