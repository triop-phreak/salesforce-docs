---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e9f45617c65bae88c1dab45e2750cb7aebf21643350e2742054d8cbfce1f1aa0
title: Configurar el componente web Lightning de Tableau Pulse
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/lwc_tableau_pulse.md
canonical_url: https://help.tableau.com/current/online/es-es/lwc_tableau_pulse.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 18d61f2ca5bce3266c359d5a342132d8a65d3c223239d9d0ee246ac5aaafebe1
description: Configure a Tableau Pulse Lightning web component on Salesforce Lightning pages.
products:
  - Tableau Cloud
---
[Saltar al contenido principal](#main-content)

# Configurar el componente web Lightning de Tableau Pulse

El componente web Lightning (LWC) de Tableau Pulse permite a los clientes de Salesforce arrastrar y soltar métricas integradas de Tableau Pulse desde Tableau Cloud en las páginas de Salesforce Lightning. El LWC de Tableau Pulse admite la integración en las páginas Aplicación, Inicio y Registro, así como en Experience Cloud y la barra de utilidades de Salesforce.

Para ver las instrucciones sobre cómo activar un LWC de Tableau, agregar una URL de confianza, configurar la autenticación integrada y la asignación de host y agregar un componente a una página de Lightning, consulte [Configurar los componentes web Lightning](https://help.tableau.com/current/online/es-es/lwc_seamless_auth.htm).

Cuando haya agregado el LWC de Tableau Pulse a su página de Lightning, configure los campos del componente.

Campo del componenteDescripción<table class="table--plain"><colgroup><col></colgroup><colgroup><col></colgroup><tbody><tr><td><strong>Campo del componente</strong></td><td><strong>Descripción</strong></td></tr><tr><td>Tableau Pulse URL (URL de Tableau Pulse)</td><td>Este campo es obligatorio. Introduzca la URL de la página o la métrica de Tableau Pulse que desea insertar.</td></tr><tr><td>Site ID (ID de sitio)</td><td>Este campo es obligatorio para la autenticación integrada si no se ha especificado una asignación de host para la URL utilizada en el campo <strong>Tableau Pulse URL</strong> (<strong>URL de Tableau Pulse</strong>). Si se ha especificado una asignación de host para el sitio de Tableau, se ignora el contenido de este campo.</td></tr><tr><td>Height (Altura)</td><td>La altura en píxeles. Cuando se establece en el valor predeterminado de 0, la altura se ajusta automáticamente para adaptarse mejor al diseño seleccionado.</td></tr><tr><td>Trazado</td><td>Determina el tamaño y el nivel de detalle mostrado. Elija entre Completo, Compacto o Mini.</td></tr><tr><td>Nombres de definición de UAF</td><td><p><strong>Páginas de aplicación, inicio y registro</strong></p><p>Seleccione entre las definiciones de reclamos de UAF configuradas en la configuración de Definición de reclamos de UAF de Tableau.</p><p>Para agregar una definición:</p><ol><li value="1"><p>Haga clic en <span class="uicontrol">Seleccionar…</span></p></li><li value="2"><p>Utilice las flechas para mover las definiciones disponibles al campo <span class="uicontrol">Seleccionado</span>.</p></li><li value="3"><p>Seleccione <span class="uicontrol">Aceptar</span>.</p></li></ol><p><strong>Páginas de Experience Cloud y barra de utilidades de Salesforce</strong></p><p>Introduzca una lista separada por comas de nombres de definiciones de reclamaciones de UAF. Para copiar nombres de definiciones, desde la aplicación Salesforce, vaya hasta la página de configuración de <span class="uicontrol">Definición de reclamaciones de UAF de Tableau</span> y seleccione <span class="uicontrol">Copiar</span>.</p></td></tr><tr><td>Debug Mode (Modo de depuración)</td><td>Marque la casilla para activar el modo de depuración.</td></tr><tr><td>Force refresh toggle (Forzar alternancia de actualización)</td><td>Cuando necesite solucionar un problema, puede alternar esta casilla de verificación para actualizar solo este componente en lugar de actualizar toda la página Generador de aplicaciones Lightning o todos los componentes de la página de Lightning.</td></tr><tr><td>Set Component Visibility: Filters (Establecer visibilidad del componente: Filtros)</td><td><p>Cree filtros para establecer cuándo se mostrará el componente. Por ejemplo, puede filtrar por un usuario, una serie de permisos o un factor de forma del dispositivo específicos.</p><p>Para agregar un filtro:</p><ol><li value="1">Seleccione <span class="uicontrol">Add Filter (Añadir filtro)</span>.</li><li value="2">Elija <span class="uicontrol">Seleccionar </span> para establecer el campo que desea utilizar como filtro.</li><li value="3">Complete la selección y luego haga clic en <span class="uicontrol">Done (Listo)</span>.</li><li value="4">Seleccione <span class="uicontrol">Done (Listo)</span> para guardar los cambios.</li></ol><p><strong>Importante</strong>:&nbsp;Debe escribir los nombres de los campos tal como están definidos en la fuente de datos. Por ejemplo, si la fuente de datos está en inglés, pero los campos de la fuente de datos están traducidos al japonés para un usuario, el usuario debe escribir el nombre del campo original en inglés.</p></td></tr><tr><td>Filtros estáticos</td><td>Agregue filtros estáticos a la métrica de Tableau Pulse (por ejemplo, Region=North).</td></tr></tbody></table>

### Campos disponibles únicamente en las páginas Record (Registro)

Los siguientes campos permiten filtrar dinámicamente hasta dos campos. Por ejemplo, puede filtrar por “ID de cuenta” usando la casilla de verificación y por “Estado/Provincia” usando los filtros avanzados.

Campo del componenteDescripción

<table class="table--plain"><colgroup><col></colgroup><colgroup><col></colgroup><tbody><tr><td><strong>Campo del componente</strong></td><td><strong>Descripción</strong></td></tr><tr><td>Filtrar por ID de registro</td><td>Se utiliza para realizar un filtrado dinámico de la vista mediante el ID de registro. El nombre del campo de la fuente de datos utilizada en la métrica de Pulse debe coincidir con el formato “ID de tipo de registro”, y distingue entre mayúsculas y minúsculas. Por ejemplo, si la página de Lightning contiene Registros de cuenta, el nombre del campo de la métrica de Pulse debe ser “ID de cuenta”.</td></tr><tr><td>Nombre del filtro dinámico de Tableau</td><td>Se utiliza para realizar un filtrado dinámico utilizando un campo específico del registro actual. Introduzca el nombre del campo en la fuente de datos de la métrica de Pulse.</td></tr><tr><td>Valor de filtro dinámico de Salesforce</td><td>Se utiliza para realizar un filtrado dinámico utilizando un campo específico del registro actual. Seleccione el campo correspondiente en el registro de Salesforce.</td></tr></tbody></table>

## Solución de problemas del componente de Tableau Pulse

En la página que contiene el componente web Lightning de Tableau Pulse, seleccione el icono en forma de engranaje y luego elija Edit Page (Editar página).

1. Haga clic en el componente web Lightning de Tableau Pulse para abrir el editor de propiedades.
2. Asegúrese de que el campo **Tableau Pulse URL** (**URL de Tableau Pulse**) contiene una URL válida correspondiente a una página o una métrica de Tableau Pulse.
3. Compruebe que el campo **Site ID** (**ID de sitio**) contiene el ID de sitio del sitio de Tableau. Para ver el ID de sitio, abra el cuadro de diálogo Compartir del libro de trabajo o la vista del sitio de Tableau.

Para obtener más información y consejos sobre la solución de problemas de otros LWC y la autenticación integrada de Tableau, consulte [Configurar los componentes web Lightning de Tableau](https://help.tableau.com/current/online/es-es/lwc_seamless_auth.htm).