---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b3b5dc1a2d40588c82954469a6522a4101275fb0ece0282be53737487a0cf869
title: Instalar conmutadores y propiedades para tabcmd (Windows)
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/tabcmd_install_flags.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/tabcmd_install_flags.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f0275d9ca9190724c011f3f465fb1dcfec1eee6dfe5f58d12c5056bc562290f6
description: Reference for install switches and properties for tabcmd on Windows.
---
[Saltar al contenido principal](#main-content)

# Instalar conmutadores y propiedades para tabcmd (Windows)

**Nota:** La utilidad de línea de comandos tabcmd versión 2.0 está disponible en [Tabcmd de Tableau](https://tableau.github.io/tabcmd). Esta nueva versión le permite ejecutar comandos tabcmd en MacOS y Linux y autenticarse mediante tokens de acceso personal (PAT). La versión 2.0 se basa en puntos de conexión públicos disponibles en Tableau Server Client (TSC) basado en Python. Esta última versión tiene soporte limitado para Tableau Server.

Puede usar los siguientes modificadores al instalar la versión 2019.4.0 o posterior de la Utilidad de línea de comandos de Tableau Server (tabcmd) desde la línea de comandos de Windows.

s**Nota:** No hay conmutadores equivalentes para la versión de Linux del instalador tabcmd.

<table class="simple-table"><colgroup><col style="width: 25%;"><col><col></colgroup><tbody><tr><td>Modificador</td><td>Descripción</td><td>Comentarios</td></tr><tr><td><code>/install</code> | <code>/repair</code> | <code>/uninstall</code> | <code>/layout</code> "<code>&lt;directory&gt;</code>"</td><td><p>Ejecute el archivo Setup para instalar, reparar o desinstalar tabcmd, o bien, con <code>/layout</code>, cree una copia local completa del paquete de instalación en el directorio especificado.</p></td><td>La opción por defecto es instalar, que muestra la interfaz de usuario y todas las indicaciones. Si no se especifica ningún directorio en una instalación nueva, se utilizará <code>C:\Program Files\Tableau\Tableau Server\&lt;version&gt;\extras\Command Line Utility</code>.</td></tr><tr><td><code>/passive</code></td><td><p>Ejecute la configuración con una interfaz de usuario mínima y sin indicaciones.</p></td><td>&nbsp;</td></tr><tr><td><code>/quiet</code> | <code>/silent</code></td><td><p>El archivo Setup se ejecuta en el modo desatendido y totalmente silencioso. No se muestran ni la interfaz ni las indicaciones.</p></td><td><p class="note"><b>Nota:</b>&nbsp;Utilice <code>/silent</code> o <code>/quiet</code>, pero no ambos.</p></td></tr><tr><td><code>/norestart</code></td><td><p>Se ejecuta el archivo Setup sin reiniciar Windows, incluso si es necesario reiniciar.</p></td><td><p class="note"><strong>Nota:</strong>&nbsp;En algunos casos aislados, no se puede suprimir un reinicio, incluso cuando se utiliza esta opción. Esto es más probable cuando se omite un reinicio anterior del sistema, por ejemplo, durante la instalación de otro software.</p></td></tr><tr><td><code>/log "&lt;log-file&gt;"</code></td><td><p>Registra la información al archivo y la ruta especificados.</p><p>De forma predeterminada, estos archivos de registro se crean en la carpeta <code>%TEMP%</code> del usuario con un nombre similar a <code>Tableau_Server_Command_Line_utility_&lt;version_code&gt;.log</code>.</p></td><td><p>Si no se especifica ninguna ubicación para el archivo, el archivo de registro se escribe en la carpeta TEMP del usuario (<code>C:\Users\&lt;username&gt;\AppData\Local\Temp</code>). Busque errores en este archivo de registro después de la instalación.</p><p>Ejemplo: <code>&lt;Setup file&gt; /silent /log "C:\Tableau\Logs\tabcmd-Install" ACCEPTEULA=1 </code></p></td></tr></tbody></table>

<table class="simple-table"><colgroup><col style="width: 25%;"><col><col></colgroup><tbody><tr><td>Propiedades</td><td>Descripción</td><td>Comentarios</td></tr><tr><td><code>ACCEPTEULA=1|0</code></td><td>Acepta el Acuerdo de licencia de usuario final (EULA). Requerido para una instalación quiet, silent y passive. 1 = aceptar el EULA, 0 = no aceptar el EULA.</td><td><p>Si no se incluye al utilizar<code>/passive</code>, <code>/silent</code> o <code>/quiet</code>, se produce un error en la instalación de manera silenciosa.</p><p>Si se incluye pero se establece en 0, la instalación se detendrá.</p></td></tr><tr><td><code>INSTALLDIR="&lt;path\to\installation\directory&gt;"</code></td><td>Instalar tabcmd en la ubicación de instalación no predeterminada especificada.</td><td><p>Especifica la ubicación para instalar tabcmd. Si no se utiliza, tabcmd se instala en <code>C:\Program Files\Tableau\Tableau Server\&lt;version_code&gt;\extras\Command Line Utility</code></p><p>Ejemplo: <code>&lt;Setup file&gt; /silent INSTALLDIR="C:\tabcmd"
					</code></p></td></tr></tbody></table>