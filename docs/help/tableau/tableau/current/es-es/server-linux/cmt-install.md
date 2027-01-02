---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 57cec5c7c8b8e52341a08134fb3340d8402950fe372f147bc79d93f54eb6a816
title: Instalar Content Migration Tool de Tableau
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/cmt-install.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/cmt-install.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a98523919f6ef1dae526a3b6f7bbe5d86ba256b53b3bbdb7c571f5c773ab4b69
description: Install or upgrade the Content Migration Tool on Windows, including command-line install switches.
products:
  - Tableau Advanced Management
---
[Saltar al contenido principal](#main-content)

# Instalar Content Migration Tool de Tableau

La instalación de Content Migration Tool de Tableau es directa y sencilla.

## Requisitos de instalación

La herramienta Content Migration Tool se ejecuta desde un equipo con Windows y se puede conectar a sitios de Tableau Cloud y Tableau Server 19.3 y posteriores con una licencia válida de Advanced Management. Para obtener más información sobre versiones compatibles, consulte [Introducción a Content Migration Tool de Tableau](https://help.tableau.com/current/server-linux/es-es/cmt-getting-started.htm).

El equipo en el que instale Content Migration Tool debe cumplir con los siguientes requisitos:

- Microsoft Windows 10 o posterior (x64)
- Intel Core i3 o AMD Ryzen 3 (Dual Core)
- 4 GB de memoria o más
- Puede conectarse a los sitios de origen y destino. Ambos sitios deben tener una licencia de [Advanced Management](https://help.tableau.com/current/server-linux/es-es/itm_intro.htm) válida para migrar contenido.
- Disco duro de 2 GB o más. El disco donde se ubique la carpeta `\temp` debe tener suficiente espacio en disco para contener una copia de todo el contenido que se está migrando en una sola migración. Todo el contenido se almacena localmente en el disco y se elimina cuando se completa la migración.
- Debe disponer de suficiente espacio libre en disco para alojar la aplicación y sus registros.

Además, confirme que la API de REST está habilitada en Tableau Server (es la opción predeterminada). Utilice el comando `tsm configuration get -k api.server.enabled` para confirmarlo. Un valor de retorno de `true` significa que la API de REST está habilitada. Para activar la API de REST, utilice el comando `tsm configuration set`. Para obtener más información, consulte [api.server.enabled](https://help.tableau.com/current/server-linux/es-es/cli_configuration-set_tsm.htm#rest_api_enabled).

## Instalar Content Migration Tool

Para instalar Content Migration Tool:

1. Descargue el instalador Content Migration Tool (`Tabcmt-64bit-<version>.exe`) para su versión de Tableau Server desde la página de descarga de [Tableau Advanced Management](https://www.tableau.com/es-es/support/releases/server-management).
2. Ejecute el programa Content Migration Tool Setup.
    
    **Nota:** Al ejecutar el programa de configuración de Content Migration Tool, se sobrescribirá la versión anterior.
3. Tras leer el EULA, seleccione I agree to the license terms and conditions y haga clic en Install.
4. Si se abre el cuadro de diálogo Control de cuentas de usuario, haga clic en Yes para permitir que el instalador realice cambios.

## Actualizar Content Migration Tool

Actualizar a la versión más reciente de Content Migration Tool le permite aprovechar las últimas funciones y correcciones incluidas en cada nueva versión.

**Importante:**

- Al ejecutar el programa de configuración de Content Migration Tool, se sobrescribirá la versión anterior.
- Content Migration Tool no admite la instalación en paralelo de versiones anteriores.

Para actualizar Content Migration Tool:

1. Inicie sesión en el equipo en el que está instalado Content Migration Tool. Si hay instancias de Content Migration Tool abiertas, guarde su plan de migración y salga de la aplicación.
2. Siga los pasos enumerados en [Instalar Content Migration Tool](#install-cmt) para descargar el último instalador y completar la actualización.

## Instalar Content Migration Tool desde la línea de comandos

Para instalar Content Migration Tool desde la línea de comandos, debe ser un administrador local en el equipo en cuestión.

### Instalar switches

Puede especificar uno o más switches en la línea de comandos del instalador. Por ejemplo:

`Tabcmt-64bit-2022-3-0.exe /quiet /norestart`

<table class="simple-table"><colgroup><col><col><col></colgroup><tbody><tr><td>Modificador</td><td>Descripción</td><td>Comentarios</td></tr><tr><td><code>/install</code> | <code>/repair</code> | <code>/uninstall</code> | <code>/layout</code> "<code>&lt;directory&gt;</code>"</td><td><p>Ejecute Setup para instalar, reparar o desinstalar <span class="mc-variable Variables.PT_deploy variable">Content Migration Tool</span>, o bien, con <code>/layout</code>, cree una copia local completa del paquete de instalación en el directorio especificado.</p></td><td>La opción por defecto es instalar, que muestra la interfaz de usuario y todas las indicaciones. Si no se especifica ningún directorio en una instalación nueva, se utilizará <code>C:\Program Files\Tableau\Tableau Content Migration Tool</code>. Si <span class="mc-variable Variables.PT_deploy variable">Content Migration Tool</span> ya está instalado, el programa de instalación usará la misma ubicación que la instalación actual.</td></tr><tr><td><code>/passive</code></td><td><p>Ejecute la configuración con una interfaz de usuario mínima y sin indicaciones.</p></td><td><span class="mc-variable Variables.PT_deploy variable">Content Migration Tool</span> no se inicia automáticamente si se instala en modo <code>/passive</code>. Para iniciar <span class="mc-variable Variables.PT_deploy variable">Content Migration Tool</span>, abra la aplicación manualmente.</td></tr><tr><td><code>/quiet</code> | <code>/silent</code></td><td><p>El archivo Setup se ejecuta en el modo desatendido y totalmente silencioso. No se muestran ni la interfaz ni las indicaciones.</p></td><td><span class="mc-variable Variables.PT_deploy variable">Content Migration Tool</span> no se inicia automáticamente si se instala en modo <code>/silent</code> o <code>/quiet</code>. Para iniciar <span class="mc-variable Variables.PT_deploy variable">Content Migration Tool</span>, abra la aplicación manualmente.<p class="note"><b>Nota:</b>&nbsp;Utilice <code>/silent</code> o <code>/quiet</code>, pero no ambos.</p></td></tr><tr><td><code>/norestart</code></td><td><p>Se ejecuta el archivo Setup sin reiniciar Windows, incluso si es necesario reiniciar.</p></td><td><p class="note"><strong>Nota:</strong>&nbsp;En algunos casos aislados, no se puede suprimir un reinicio, incluso cuando se utiliza esta opción. Esto es más probable cuando se omite un reinicio anterior del sistema, por ejemplo, durante la instalación de otro software.</p></td></tr></tbody></table>

## ¿Quién puede hacer esto?

Un usuario con acceso de administrador en el equipo.