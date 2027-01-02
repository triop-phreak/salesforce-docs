---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f148d4c70b0d61c0ca6fbf2b99f624cd9e04b51462c568363f741d76e2e601eb
title: Comprobar los permisos de carpeta
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server/runas_confirm_read_ex.md
canonical_url: https://help.tableau.com/current/server/es-es/runas_confirm_read_ex.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bcbb790ee342e15950576a65d6c041d2f3f598ec98428c0aa9b8f50dd98916f7
description: Understand folder permissions required by the Run As service account.
---
[Saltar al contenido principal](#main-content)

# Comprobar los permisos de carpeta

La cuenta en la que se ejecuta el servicio de Tableau Server se denomina "Ejecutar como servicio". La cuenta Ejecutar como servicio requiere permiso para acceder a los recursos de carpeta específicos del equipo Windows.

Este tema proporciona:

- Una descripción de los permisos requeridos por la cuenta Ejecutar como servicio
- Información sobre la instalación de Tableau Server en ubicaciones no predeterminadas.
- Cómo volver a aplicar permisos en una cuenta Ejecutar como servicio existente mediante TSM.

Este tema hace referencia a la unidad donde Windows está instalado como _unidad del sistema_. La unidad del sistema equivale a la variable de entorno Windows, `%WINDIR%`. La unidad donde Tableau Server está instalado se denomina _unidad de instalación_.

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 20%;"><col style="width: 20%;"><col style="width: 40%;"><col style="width: 20%;"></colgroup><tbody><tr><th>Recurso</th><th>Sistema o unidad de instalación</th><th>Ruta de archivos</th><th>Permisos necesarios</th></tr><tr><td>carpeta</td><td>system</td><td><code>SYSTEMROOT:\windows\system32</code></td><td>Leer, Mostrar contenido de la carpeta</td></tr><tr><td>ejecutable</td><td>system</td><td><code>SYSTEMROOT:\windows\system32\cmd.exe</code></td><td>Leer y ejecutar</td></tr><tr><td>Raíz de la unidad</td><td>instalar</td><td>raíz, por ejemplo, <code>Local Disk (C:)</code></td><td>Leer, Mostrar contenido de la carpeta</td></tr><tr><td>carpeta</td><td>instalar</td><td><code>PROGRAMFILES\Tableau\Tableau Server</code></td><td>Modificar</td></tr><tr><td>carpeta</td><td>instalar (en la unidad del sistema)</td><td><code>\ProgramData\Tableau\Tableau Server\</code></td><td>Modificar</td></tr><tr><td>carpeta</td><td>instalar (en una unidad que no es del sistema)</td><td><code>\Tableau\Tableau Server\data\</code></td><td>Modificar</td></tr></tbody></table>

Al actualizar la cuenta Ejecutar como servicio en TSM, un proceso en segundo plano configura los permisos de la carpeta en el equipo de Tableau para la cuenta Ejecutar como servicio especificada.

En este caso, cuando efectúe una instalación en la carpeta predeterminada de la unidad del sistema (C:\\Program Files\\Tableau), la configuración de los permisos de carpeta la gestionará TSM. No es necesario comprobar ni cambiar ningún permiso de carpeta en este caso. Si instala Tableau Server en una unidad diferente, deberá configurar manualmente algunos permisos.

## Instalación en una ubicación no predeterminada

Si va a instalar Tableau Server en una ubicación no predeterminada en una unidad diferente, deberá configurar los permisos en la carpeta de instalación para la cuenta de servicio Ejecutar como, así como las cuentas locales predefinidas: Servicio local del servicio de red y Sistema.

La siguiente tabla describe los permisos que se aplican si instala Tableau Server en una ubicación no predeterminada. Todos estos permisos se establecen en la carpeta de instalación y las subcarpetas y archivos en la carpeta de instalación los heredan. Estos permisos los configura el programa de instalación de Tableau y también se reconfiguran cada vez que actualiza Tableau Server a una nueva versión. Cambiar los permisos en estas carpetas puede afectar a la funcionalidad.

Para obtener más información acerca de las diferentes cuentas utilizadas por Tableau Server, consulte [Cuentas y permisos de Windows](https://help.tableau.com/current/server/es-es/security_windows_accounts_perms.htm).

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 50%;"><col style="width: 50%;"></colgroup><tbody><tr><th>Establezca permisos para esta cuenta:</th><th>Permisos necesarios</th></tr><tr><td>La cuenta de usuario que se utiliza para instalar y actualizar Tableau Server</td><td>Control completo</td></tr><tr><td>La cuenta de usuario que se utiliza para ejecutar comandos de TSM</td><td>Control completo</td></tr><tr><td>Cuenta del sistema</td><td>Control completo</td></tr><tr><td>Cuenta de servicio Ejecutar como, servicio de red y servicio local</td><td>Leer y ejecutar</td></tr></tbody></table>

## Volver a aplicar los permisos de carpeta

En algunas organizaciones, se utiliza una Directiva de grupo o cualquier otra solución de gestión de sistemas para estandarizar permisos y cuentas en servidores de aplicaciones. Si su organización ejecuta dicha solución, asegúrese de configurar el sistema para alojar los permisos de carpeta requeridos por la cuenta Ejecutar como servicio. Si los permisos de carpetas de la cuenta Ejecutar como servicio han cambiado, puede utilizar TSM para volver a aplicarlos. Consulte [Cambiar una cuenta de dominio Ejecutar como servicio existente por una cuenta diferente](https://help.tableau.com/current/server/es-es/runas_acct.htm#Reapplyi).