---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 417c9943357e2c9a60d0b7ebd5c5dbf466c20208367e2d576ae414d926a2da30
title: Instalar conmutadores y propiedades para tabcmd (Windows)
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/tabcmd_install_flags.md
canonical_url: https://help.tableau.com/current/online/es-es/tabcmd_install_flags.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1a98ee4f3443dce2a3430da6947f4f34af67b872b792b3ac7efb1cf6795aa217
description: Reference for install switches and properties for tabcmd on Windows.
---
[Saltar al contenido principal](#main-content)

# Instalar conmutadores y propiedades para tabcmd (Windows)

**Importante:** De agosto de 2024 y marzo de 2025, los sitios de Tableau Cloud se migraron a Salesforce [Hyperforce](https://help.salesforce.com/s/articleView?id=000388902&type=1). Como resultado de la migración, tabcmd 1.0 ya no es compatible. Planifique la migración a tabcmd 2.0 lo antes posible para asegurarse de que no se ve afectado por el cambio. Esta retirada no afecta a Tableau Server.

**Nota:** En la mayoría de los casos, debe utilizar la utilidad de línea de comandos tabcmd 2.0 (tabcmd 2.0) con Tableau Cloud. Tabcmd 2.0 está disponible en [Tabcmd de Tableau](https://tableau.github.io/tabcmd). Esta nueva versión le : permite ejecutar comandos tabcmd en MacOS y Linux, autenticarse mediante tokens de acceso personal (PAT), lo que le permite cumplir con la autenticación multifactor (MFA). La versión 2.0 se basa en puntos finales públicos disponibles en Tableau Server Client (TSC) basado en Python.

Puede usar los siguientes modificadores al instalar la versión 2019.4.0 o posterior de la Utilidad de línea de comandos de Tableau Server (tabcmd) desde la línea de comandos de Windows.

s**Nota:** No hay conmutadores equivalentes para la versión de Linux del instalador tabcmd.

<table class="simple-table"><colgroup><col style="width: 25%;"><col><col></colgroup><tbody><tr><td>Modificador</td><td>Descripción</td><td>Comentarios</td></tr><tr><td><code>/install</code> | <code>/repair</code> | <code>/uninstall</code> | <code>/layout</code> "<code>&lt;directory&gt;</code>"</td><td><p>Ejecute el archivo Setup para instalar, reparar o desinstalar tabcmd, o bien, con <code>/layout</code>, cree una copia local completa del paquete de instalación en el directorio especificado.</p></td><td>La opción por defecto es instalar, que muestra la interfaz de usuario y todas las indicaciones. Si no se especifica ningún directorio en una instalación nueva, se utilizará <code>C:\Program Files\Tableau\Tableau Server\&lt;version&gt;\extras\Command Line Utility</code>.</td></tr><tr><td><code>/passive</code></td><td><p>Ejecute la configuración con una interfaz de usuario mínima y sin indicaciones.</p></td><td>&nbsp;</td></tr><tr><td><code>/quiet</code> | <code>/silent</code></td><td><p>El archivo Setup se ejecuta en el modo desatendido y totalmente silencioso. No se muestran ni la interfaz ni las indicaciones.</p></td><td><p class="note"><b>Nota:</b>&nbsp;Utilice <code>/silent</code> o <code>/quiet</code>, pero no ambos.</p></td></tr><tr><td><code>/norestart</code></td><td><p>Se ejecuta el archivo Setup sin reiniciar Windows, incluso si es necesario reiniciar.</p></td><td><p class="note"><strong>Nota:</strong>&nbsp;En algunos casos aislados, no se puede suprimir un reinicio, incluso cuando se utiliza esta opción. Esto es más probable cuando se omite un reinicio anterior del sistema, por ejemplo, durante la instalación de otro software.</p></td></tr><tr><td><code>/log "&lt;log-file&gt;"</code></td><td><p>Registra la información al archivo y la ruta especificados.</p><p>De forma predeterminada, estos archivos de registro se crean en la carpeta <code>%TEMP%</code> del usuario con un nombre similar a <code>Tableau_Server_Command_Line_utility_&lt;version_code&gt;.log</code>.</p></td><td><p>Si no se especifica ninguna ubicación para el archivo, el archivo de registro se escribe en la carpeta TEMP del usuario (<code>C:\Users\&lt;username&gt;\AppData\Local\Temp</code>). Busque errores en este archivo de registro después de la instalación.</p><p>Ejemplo: <code>&lt;Setup file&gt; /silent /log "C:\Tableau\Logs\tabcmd-Install" ACCEPTEULA=1 </code></p></td></tr></tbody></table>

<table class="simple-table"><colgroup><col style="width: 25%;"><col><col></colgroup><tbody><tr><td>Propiedades</td><td>Descripción</td><td>Comentarios</td></tr><tr><td><code>ACCEPTEULA=1|0</code></td><td>Acepta el Acuerdo de licencia de usuario final (EULA). Requerido para una instalación quiet, silent y passive. 1 = aceptar el EULA, 0 = no aceptar el EULA.</td><td><p>Si no se incluye al utilizar<code>/passive</code>, <code>/silent</code> o <code>/quiet</code>, se produce un error en la instalación de manera silenciosa.</p><p>Si se incluye pero se establece en 0, la instalación se detendrá.</p></td></tr><tr><td><code>INSTALLDIR="&lt;path\to\installation\directory&gt;"</code></td><td>Instalar tabcmd en la ubicación de instalación no predeterminada especificada.</td><td><p>Especifica la ubicación para instalar tabcmd. Si no se utiliza, tabcmd se instala en <code>C:\Program Files\Tableau\Tableau Server\&lt;version_code&gt;\extras\Command Line Utility</code></p><p>Ejemplo: <code>&lt;Setup file&gt; /silent INSTALLDIR="C:\tabcmd"
					</code></p></td></tr></tbody></table>