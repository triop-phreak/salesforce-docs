---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 27ff980d6b4dab3bcb8f3cf46f5f7207b3b2b9b365ec4dcdb2b131bd7cf926e1
title: Activar Tableau utilizando la administración de licencias basada en el inicio de sesión
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/license_lblm.md
canonical_url: https://help.tableau.com/current/online/es-es/license_lblm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d430b2f23320bd3efd68675fa588bc03eb117e2c4fdb13ed663214ce33ccbdc6
description: Activate Tableau Desktop using login-based license management with Tableau Cloud.
---
[Saltar al contenido principal](#main-content)

# Activar Tableau utilizando la administración de licencias basada en el inicio de sesión

Administración de licencias basadas en inicio de sesión es la opción de administración y activación de licencias preferida para los roles de Creator en Tableau Cloud y está habilitada de forma predeterminada en su sitio.Administración de licencias basadas en inicio de sesión permite a los usuarios autorizados activar y desbloquear Tableau Desktop y/o Tableau Prep Builder iniciando sesión en Tableau Cloud.Administración de licencias basadas en inicio de sesión elimina la necesidad de distribuir y administrar claves de producto para Tableau Desktop y Tableau Prep Builder.

Solo se necesita un sitio de Tableau Cloud para autorizar el Tableau Desktop o Tableau Prep Builder de un usuario.Puede asignar roles de Creator a usuarios que usen Tableau Desktop y Tableau Prep Builder para la activación de licencias y la administración de licencias centralizada.Además, Administración de licencias basadas en inicio de sesión le proporciona más visibilidad sobre el uso de las licencias.

Puede usar las vistas administrativas de Tableau Cloud para ver la asignación y el uso de puestos de Creator en un solo lugar.Las vistas administrativas proporcionan información sobre quién está usando sus licencias de Creator y muestra el contrato de licencia más reciente y la versión de ambos Tableau Desktop y Tableau Prep Builder, lo que le ayuda a supervisar sus implementaciones de Tableau.

Los siguientes productos de Tableau admiten Administración de licencias basadas en inicio de sesión:

- Tableau Cloud
- Tableau Server
- Tableau Desktop
- Tableau Prep Builder

## Funcionamiento de la administración de licencias basada en el inicio de sesión

Cuando se utiliza Administración de licencias basadas en inicio de sesión, Tableau Desktop o Tableau Prep Builder, se contacta periódicamente con Tableau Cloud para comprobar que el usuario tiene el rol de Creator y para obtener la autorización necesaria para la ejecución.Tableau Cloud se pone en contacto con el servicio de autorización para ejecutar (ATR) hospedado en Tableau para comprobar que se permite la activación del cliente de Tableau Desktop.El servicio ATR verifica y administra la licencia y la duración del periodo de autorización.Los diagramas siguientes muestran el proceso de comunicación entre el cliente, Tableau Cloud y el servicio de licencias.

Tableau usa puertos comunes (80 y 443) para enviar solicitudes a través de Internet.En la mayoría de los casos, el equipo donde esté instalado Tableau Desktop o Tableau Prep Builder y la red donde se ejecute ya estarán configurados para permitir el acceso necesario.Para obtener más información sobre los puertos que usa Tableau, consulte [Requisitos de acceso a Internet](https://help.tableau.com/current/desktopdeploy/es-es/desktop_deploy_proxy.htm).

#### Administración de licencias basadas en inicio de sesión con Tableau Cloud

![Un diagrama que muestra el proceso de comunicación entre el licenciante y los componentes de licencia para la administración de licencias basada en inicio de sesión con Tableau Cloud.](/tableau/current/es-es/online/es-es/Img/virtual_desktop_online_lblm.png)

1. Instale Tableau Desktop o Tableau Prep Builder y seleccione **Activar con sus credenciales**.Inicie sesión en su sitio de Tableau Cloud.
2. Tableau Cloud verifica que tiene el rol de Creator.Si no, se produce un error.En caso afirmativo, Tableau Cloud se comunica con el servicio ATR.
3. El servicio ATR devuelve una concesión ATR a Tableau Cloud.
4. Tableau Cloud proporcionan una concesión ATR a Tableau Desktop o Tableau Prep Builder para finalizar la activación.

## Utilizar administración de licencias basada en el inicio de sesión

Para utilizar la administración de licencias basada en el inicio de sesión, necesita instalarTableau Desktop y usarlo con Tableau Cloud.

### Paso 1: habilitar la administración de licencias basada en el inicio de sesión

Administración de licencias basadas en inicio de sesión está habilitado de forma predeterminada para Tableau Cloud y Tableau Desktop.Para utilizar Administración de licencias basadas en inicio de sesión, necesita instalar Tableau Desktop y activarlo con Tableau Cloud.Si va a activar Tableau Desktop, vaya al [Paso 3: Activar Tableau Desktop](#Step_3).

Cambie la configuración de Administración de licencias basadas en inicio de sesión en Tableau Desktop o Tableau Prep Builder en el momento de la instalación.

Para cambiar la configuración de Administración de licencias basadas en inicio de sesión en la línea de comandos, puede ejecutar el archivo .exe del instalador desde la línea de comandos del equipo como administrador.Si necesita extraer los archivos .msi, siga las instrucciones para [Extraer y ejecutar el instalador de Windows (MSI)](https://help.tableau.com/current/desktopdeploy/es-es/desktop_deploy_automate.htm#msi).

Para una duración distinta a la predeterminada de 14 días/1 209 600 segundos, incluya el conmutador `ATRREQUESTEDDURATIONSECONDS`.Por ejemplo:

`tableauDesktop-64bit-2024-2-0.exe /quiet /norestart ACCEPTEULA=1 ATRREQUESTEDDURATIONSECONDS=43200`

Debe ejecutar el comando desde el directorio en el que se encuentra el archivo .exe o bien debe especificar una ruta completa a la ubicación de dicho archivo en el equipo.No ejecute el programa de instalación desde un directorio compartido de su red.Descargue el archivo .exe a un directorio del equipo en el que va a efectuar la instalación

El siguiente ejemplo muestra el comando del instalador de Windows que deshabilita la administración de licencias basada en el inicio de sesión:

`tableauDesktop-64bit-2024-2-0.exe /quiet /norestart ACCEPTEULA=1 LBLM=disabled`

o

`tableauPrepBuilder-64bit-2024-2-0.exe /quiet /norestart ACCEPTEULA=1 LBLM=disabled`

Para establecer la URL predeterminada para Tableau Server que desea que los usuarios usen para la activación cuando usen Administración de licencias basadas en inicio de sesión, agregue la opción `ACTIVATIONSERVER` o `WorkGroupServer`.

Para actualizar el .exe:

`tableauDesktop-64bit-2024-2-0.exe /quiet /norestart ACCEPTEULA=1 ACTIVATIONSERVER=http://<tableau_online_site_url>`

Para actualizar el registro:

`reg.exe add HKEY_LOCAL_MACHINE\SOFTWARE\Tableau\Tableau 2024.2\Settings /f /v WorkGroupServer /d https://<tableau_server_url>`

**Nota:** La opción `ACTIVATIONSERVER` está pensada solo para la primera activación.Si ya ha iniciado sesión en esta versión de Tableau, usa la opción `WorkGroupServer` (Windows) o `WorkgroupServer` (macOS).Por ejemplo, si está utilizando Tableau Desktop en Windows y ha iniciado sesión correctamente, usaría la opción `WorkGroupServer` para especificar un servidor de activación.En Tableau Desktop en macOS, usaría la opción `WorkgroupServer`.En macOS, esta opción distingue entre mayúsculas y minúsculas y usa una "g" minúscula.

Cambiar la configuración de administración de licencias basada en el inicio de sesión en Tableau Desktop editando el Registro

Si Tableau Desktop ya está instalado, puede cambiar la configuración de Administración de licencias basadas en inicio de sesión editando el registro de Windows.

Para apagar Administración de licencias basadas en inicio de sesión:

`reg.exe add HKEY_LOCAL_MACHINE\SOFTWARE\Tableau\ATR /f /v LBLM /d disabled`

Para que Administración de licencias basadas en inicio de sesión sea la única opción de inicio de sesión:

`reg.exe add HKEY_LOCAL_MACHINE\SOFTWARE\Tableau\ATR /f /v LBLM /d required`

O bien, puede habilitar, deshabilitar o solicitar Administración de licencias basadas en inicio de sesión editando el registro directamente:

1. Como administrador del equipo en el que se ejecuta Tableau Desktop, haga una copia de seguridad del archivo de registro antes de modificarlo.
2. Edite el registro y, en `HKEY_LOCAL_MACHINE\SOFTWARE\Tableau`, busque el subárbol denominado ATR y modifique el valor LBLM para reflejar la configuración deseada:
    
    1. Nombre: LBLM.
    2. Datos: habilitada, deshabilitada o necesaria.
3. Reinicie Tableau para que los cambios surtan efecto.

Cambiar la configuración de Administración de licencias basadas en inicio de sesión en Tableau Desktop para macOS

Para cambiar la configuración de Administración de licencias basadas en inicio de sesión en macOS, ejecute los siguientes comandos en una ventana de terminal para actualizar el archivo de preferencias y, a continuación, instale o reinicie Tableau Desktop.

Para apagar Administración de licencias basadas en inicio de sesión:

`sudo defaults write /Library/Preferences/com.tableau.ATR LBLM "disabled"`

Para que Administración de licencias basadas en inicio de sesión sea la única opción de inicio de sesión:

`sudo defaults write /Library/Preferences/com.tableau.ATR LBLM "required"`

Para establecer la URL predeterminada para el servidor de Tableau que desea que los usuarios usen para la activación cuando utilicen Administración de licencias basadas en inicio de sesión en macOS.

Activación por primera vez:

`sudo defaults write /Library/Preferences/com.tableau.ATR LBLM "required"`

Activaciones posteriores:

`sudo defaults write /Library/Preferences/com.tableau.Tableau-<version> Settings.WorkgroupServer "https://<tableau_server_url>"`

**Nota:** En Tableau Desktop en macOS, usaría la opción `WorkgroupServer`.En macOS, esta opción distingue entre mayúsculas y minúsculas y usa una "g" minúscula.

#### Configuración de Administración de licencias basadas en inicio de sesión

Utilice la siguiente configuración para cambiar Administración de licencias basadas en inicio de sesión, establezca la duración de ATR y establezca la dirección URL del servidor de activación.

<table class="simple-table" style="width: 100%;"><colgroup><col style="width: 154px;"><col style="width: 155px;"><col style="width: 587px;"></colgroup><tbody><tr><td><b>Valor</b></td><td><b>Valor</b></td><td><b>Descripción</b></td></tr><tr><td><code>LBLM</code></td><td>habilitada, deshabilitada o necesaria</td><td><p>Si se establece en <code>enabled</code> (el valor predeterminado), las pantallas de licencia presentarán las dos opciones de activación (clave de producto o credenciales).</p><p>Si se establece en <code>disabled</code>, <span class="mc-variable Variables.IBA_lowercase variable">Administración de licencias basadas en inicio de sesión</span> no aparecerá en las pantallas de activación de licencias.</p><p>Establecerlo en <code>required</code>, <span class="mc-variable Variables.IBA_lowercase variable">Administración de licencias basadas en inicio de sesión</span> es la única forma de activar <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> (cuando aparezca la pantalla de la licencia, solo ofrecerá la opción de credenciales para la activación).</p><p class="note"><b>Nota:</b> Cuando <code>LBLM</code> está activada o es obligatoria, también se activan los informes.</p></td></tr><tr><td><code>ATRREQUESTEDDURATIONSECONDS</code></td><td>1209600</td><td><p>Establece la duración de la autorización de ejecución (ATR) en segundos, que es el tiempo durante el que una instancia de <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> y Tableau Prep Builder tiene autorización para ejecutarse.El valor predeterminado es 1209600 segundos (14 días).No use comas como separadores en el valor.</p></td></tr><tr><td><code>ACTIVATIONSERVER</code></td><td><p>http://&lt;tableau_online_site_url&gt;</p></td><td>Para la primera activación, establece la URL predeterminada del sitio de <span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> que desea que los usuarios utilicen para la activación.</td></tr><tr><td><code>WorkGroupServer</code>(Windows)<code>WorkgroupServer</code> (Mac OS)</td><td><p>http://&lt;tableau_server_url&gt;</p></td><td><p>Para actualizaciones del registro de Windows o macOS plist, establece la URL predeterminada para el <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span> que quiere que los usuarios utilicen para la activación.</p><p class="note"><b>Nota:</b> En <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> en macOS, usaría la opción WorkgroupServer.En macOS, esta opción distingue entre mayúsculas y minúsculas y usa una "g" minúscula.</p></td></tr><tr><td><code>REPORTINGFREQUENCYSECONDS</code></td><td>3&nbsp;600</td><td>Establece el valor predeterminado (en segundos) para la frecuencia con la que se envía el informe <span class="mc-variable Variables.IBA_lowercase variable">Administración de licencias basadas en inicio de sesión</span> a <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span> o <span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span>.El ajuste mínimo es de 60 segundos y el valor predeterminado es 3&nbsp;600 segundos (una hora).Cambie esta configuración para reducir la carga en <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span> o para reducir el tráfico de red.Independientemente de la duración de la concesión de autorización para ejecutar (ATR) establecida, <code>REPORTINGFREQUENCYSECONDS</code> establece el intervalo de tiempo al que el cliente de <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> o <span class="mc-variable Variables.TabsProductPrepBuilder variable">Tableau Prep Builder</span> informa de las activaciones de <span class="mc-variable Variables.IBA_lowercase variable">Administración de licencias basadas en inicio de sesión</span> de nuevo a <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span> o <span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span>.</td></tr></tbody></table>

Configuración adicional para implementaciones virtuales

Tableau Desktop Y Tableau Prep Builder contactan periódicamente con Tableau Cloud o Tableau Server para comprobar que Tableau tiene los permisos necesarios para ejecutarse, de acuerdo con su licencia.Después, Tableau Cloud o Tableau Server contacta con el servicio ATR para verificar la licencia y la duración del periodo de autorización.

Al configurar una implementación virtual (no persistente) de Tableau Desktop o Tableau Prep Builder, el tiempo de duración se debe fijar a uno de los valores más bajos tales como 4 u 8 horas para evitar un mensaje de error de activación de uso excesivo.Después de devolver la máquina virtual (VM), el servicio ATR controlará la supervisión de activación.

Las siguientes marcas deben utilizarse en una imagen de origen antes de publicar Tableau Desktop para los usuarios finales.Cada usuario final activará el software iniciando sesión en Tableau Server o Tableau Cloud con cada nueva máquina virtual entregada.No es necesario introducir ninguna clave de producto si el usuario final tiene el rol de Creator de Tableau en Tableau Server o Tableau Cloud.

Si está utilizando la administración de licencias basada en el inicio de sesión para Tableau Desktop o Tableau Prep Builder en una máquina virtual, es posible que aparezca un mensaje de error que indique que la información de su licencia ha cambiado cada vez que inicia una máquina virtual para Tableau Desktop o Tableau Prep Builder.Este error obliga a reiniciar, por lo que se le pedirá que vuelva a activar Tableau Desktop.Este error se produce porque el servicio ATR envía un nuevo token que no coincide con la caché de licencias.

#### Microsoft Windows

Para evitar que el error ocurra en Microsoft Windows, puede usar las opciones `SYNCHRONOUSLICENSECHECK` y `SILENTLYREGISTERUSER` con el instalador de Windows.Por ejemplo:

`tableau-setup-std-tableau-2024 SYNCHRONOUSLICENSECHECK="true" SILENTLYREGISTERUSER="true" ATRREQUESTEDDURATIONSECONDS=14400`

o

`tableauDesktop-64bit-2024-2-0.exe /quiet /norestart ACCEPTEULA=1 ATRREQUESTEDDURATIONSECONDS=14400 ACTIVATIONSERVER=http://<tableau_online_site_url> SYNCHRONOUSLICENSECHECK="true" SILENTLYREGISTERUSER="true"`

Si Tableau Prep Builder y Tableau Desktop se usan en un Escritorio virtual, `ATRREQUESTEDDURATIONSECONDS` solo se debe configurar durante la instalación de Tableau Desktop.Sin embargo, si planea instalarlo Tableau Prep Builder de forma independiente, tendrá que configurar `ATRREQUESTEDDURATIONSECONDS` durante la instalación de Tableau Prep Builder.

O bien, puede editar las siguientes claves del registro en la imagen de origen:

`Reg key path: HKLM\SOFTWARE\Tableau\<Tableau version>\Settings\`

`Reg key (String value, need to set to true to make that feature enabled)`

`SynchronousLicenseCheck`

`SilentlyRegisterUser`

#### macOS

Para evitar que ocurra el error en macOS, ejecute el siguiente comando para configurar el marcador `LicenseCache.Desktop` como `'false'`.

`sudo defaults write ~/Library/Preferences/com.tableau.Tableau-<version>.plist LicenseCache.Desktop false`

### (Opcional) Paso 2: cambiar duración de la autorización para ejecutar (ATR)

La configuración predeterminada de Administración de licencias basadas en inicio de sesión para la duración de la autorización para ejecutar (ATR) es adecuada para la mayoría de los entornos, pero puede cambiar esta configuración predeterminada si es necesario.Administración de licencias basadas en inicio de sesión utiliza la autorización predeterminada para ejecutar (ATR) de 1 209 600 segundos (14 días), que es el tiempo que una instancia de Tableau Desktop y Tableau Prep Builder está autorizada para ejecutarse.Esto significa que tras la autorización inicial, puede usar Tableau sin conexión a la red durante 14 días antes de que la activación caduque.

El valor de duración predeterminado para Administración de licencias basadas en inicio de sesión no es adecuado para entregar una solución de entrega de máquinas virtuales no persistentes a los usuarios finales.La duración del ATR debe reducirse a 4 o 12 horas, según el uso de la máquina virtual.Cuando se entrega una nueva máquina virtual a un usuario final, se crea una nueva autoridad para ejecutar el token.Cuando se devuelve la máquina virtual, este token también se devuelve y se puede usar en la nueva autorización de máquina virtual para ejecutar la solicitud.

**Nota:** La administración de licencias basada en el inicio de sesión utiliza la siguiente jerarquía a la hora de determinar la duración del ATR.

1. **Servicio ATR:** establece las duraciones mínima (4 horas/14 400 segundos) y máxima (90 días/7 776 000 segundos) de ATR aplicables a todos los usuarios/instalaciones.Especifica la duración predeterminada de ATR (14 días/1 209 600 segundos) si no se especifica nada en Tableau Server o Tableau Desktop.
2. **Tableau Desktop**: opcionalmente, puede especificar la duración de ATR (`ATRREQUESTEDDURATIONSECONDS`) para el equipo donde está instalado.Si es necesario, puede cambiar la duración predeterminada de ATR (14 días/1 209 600 segundos) a una configuración dentro del mínimo (4 horas/14 400 segundos) y máximo (90 días/7 776 000 segundos) del servicio ATR.Esta duración local de ATR anula cualquier duración establecida por el servicio ATR o Tableau Server.Sin embargo, esta duración de ATR predeterminada no puede ser mayor que la duración máxima de ATR establecida en Tableau Server.

Cambiar la duración de la ATR en Tableau Desktop editando el registro

Para utilizar una duración distinta de la predeterminada de 14 días/1 209 600 segundos, actualice la configuración del registro `ATRRequestedDurationSeconds`.Por ejemplo:

1. Como administrador del equipo en el que se ejecuta Tableau Desktop, haga una copia de seguridad del archivo de registro antes de modificarlo.
2. Edite el registro y, en `HKEY_LOCAL_MACHINE\SOFTWARE\Tableau\ATR`, actualice ATRRequestedDurationSeconds de la siguiente manera (0 utiliza la configuración predeterminada):
    1. Nombre: busque un valor de cadena llamado `ATRRequestedDurationSeconds`.
    2. Datos: cambie los segundos de duración que debería haber.Por ejemplo, añada 43200 para establecer una duración de 12 horas.
3. Reinicie Tableau de modo que los cambios surtan efecto.

Cambiar la duración de la ATR en Tableau Desktop en macOS

Para una duración distinta a la predeterminada de 14 días/1 209 600 segundos, incluya el ajuste de preferencias `ATRRequestedDurationSeconds`.Por ejemplo:

`sudo defaults write /Library/Preferences/com.tableau.ATR ATRRequestedDurationSeconds -string "43200"`

### Paso 3: Activar Tableau Desktop

1. Ejecute el programa de instalación de Tableau Desktop.
2. La pantalla Activar Tableau incluirá la opción Activar iniciando sesión en un servidor.
    
    ![Ventana de activación de la licencia de Tableau.](/tableau/current/es-es/online/es-es/Img/license_lblm.png)
3. Haga clic en Activar iniciando sesión en un servidor y luego haga clic en el enlace de Tableau Cloud.
    
    Cuando se le solicite, introduzca credenciales válidas para iniciar sesión en un sitio Tableau Cloud como usuario con una suscripción con el rol Creator y, a continuación, haga clic en Aceptar.

## Ver el uso de licencias basadas en inicio de sesión

Puede ver el uso de licencias basadas en inicio de sesión para Tableau Cloud o Tableau Server. El informe muestra los usuarios, hosts, rol de usuario, producto, versión, activaciones, los perfiles de Creator que estén en uso, los que no estén en uso y cuándo un perfil de Creator se utilizó por última vez. Puede ver los datos de los últimos 30 días hasta un máximo de 183 días.

Para consultar la vista administrativa del uso de licencia de Administración de licencias basadas en inicio de sesión:

1. En Tableau Cloud o Tableau Server, en el panel de navegación, haga clic en Estado del sitio.
    
    ![Página de Estado del sitio que muestra una lista de dashboards que supervisan la actividad del sitio.](/tableau/current/es-es/online/es-es/Img/lblm.png)
2. En la página Estado del sitio, haga clic en Uso de licencia basadas en inicio de sesión.
3. Opcional. En la pantalla del informe, puede cambiar la ventana de tiempo para mostrar cuándo se usaron los espacios por última vez, filtrar las acciones, filtrar el nombre de usuario y ordenar por columnas.
    
    ![Ejemplo de un informe de uso de administración de licencias basada en inicio de sesión.](/tableau/current/es-es/online/es-es/Img/lblm_usage_report.png)

## Solución de problemas

Es posible que encuentre uno de los siguientes mensajes de error al usar Administración de licencias basadas en inicio de sesión.Utilice la siguiente información para resolver el problema.

Si Administración de licencias basadas en inicio de sesión se puede usar como una opción de activación en Tableau Desktop, pero no en su sitio de Tableau Cloud, puede aparecer el siguiente mensaje de error:

_Administración de licencias basadas en inicio de sesión no está habilitado en el servidor al que se ha conectado.Seleccione un servidor diferente al que conectarse, utilice una clave de producto para activar su licencia o inicie una prueba gratuita para empezar a trabajar inmediatamente._

Contacte con su administrador o el administrador de cuentas de Tableau para asegurarse de que su sitio de Tableau Cloud está habilitado para Administración de licencias basadas en inicio de sesión.

### Administración de licencias basadas en inicio de sesión no está habilitado en Tableau Desktop

Si Administración de licencias basadas en inicio de sesión no está habilitado en Tableau Desktop, no tendrá la opción de activar Tableau usando sus credenciales.

Si la opción Administración de licencias basadas en inicio de sesión se ha desactivado durante la instalación o con una actualización, consulte [Paso 1: habilitar la administración de licencias basada en el inicio de sesión](#Step_1).

### La fecha de vencimiento de la clave de producto no cambia después de comprar una suscripción anual

Después de comprar una renovación de Tableau Cloud, puede parecer que la licencia de Tableau Desktop va a expirar.Sin embargo, no es así.En Administrar claves de producto, la fecha de caducidad de las nuevas suscripciones de Tableau Cloud no se actualiza hasta dos semanas antes de la fecha de vencimiento anterior del sitio.

### No tiene una licencia de Creator

Al intentar activarla desde Tableau Desktop, puede aparecer el mensaje de error siguiente:

_No tiene una licencia de Creator.Póngase en contacto con su administrador para obtener una._

Este error se muestra si no se le ha asignado un rol de Creator.Si pertenece a varios sitios en Tableau Cloud o Tableau Server, necesitará iniciar sesión en el sitio donde tiene el rol de Creator cuando utilice Administración de licencias basadas en inicio de sesión.De lo contrario, recibirá este error.

Para comprobar que la clave de producto que ha activado en el servidor incluye licencias Creator, abra la interfaz de usuario web de TSM y haga clic en Configuración y luego haga clic en Licencias.

### Ha activado el número máximo de equipos

Al intentar activarla desde Tableau Desktop, puede aparecer el mensaje de error siguiente:

_Ha activado Tableau el número máximo de veces permitido para su cuenta.Debe esperar a que caduque la activación de licencia en otro equipo antes de volver a activar Tableau._

Este error se muestra cuando se activa Tableau desde varios equipos con las mismas credenciales de Creator y se supera el número máximo de activaciones.Debe esperar hasta que el token de autorización para ejecutar (ATR) expire en uno de los equipos existentes antes de intentar activar un equipo nuevo.Si está utilizando máquinas virtuales (VM) no persistentes, puede acortar la duración de su ATR para evitar que este error se repita.

#### Acortar la duración del token ATR para una activación máxima

Si encuentra este error de uso máximo al utilizar una implementación virtual no persistente, es posible acortar la duración del ATR a 4 horas (14400 segundos) para evitar el error en el futuro.

Los siguientes pasos alivian la ocupación de un equipo previamente activado con Administración de licencias basadas en inicio de sesión que ya no se utilizará, con el fin de liberar un espacio para activarlo en un equipo nuevo:

1. Abra un símbolo del sistema como administrador en un equipo de Tableau Desktop que ya no se utilizará.
2. Vaya al directorio de archivos binarios (\\bin) de Tableau mediante este comando:
    
    Windows: `cd Program Files\Tableau\Tableau <version>\bin`
    
    Mac: `cd /Applications/Tableau\ Desktop\ <version>.app/Contents/MacOS`
3. Ejecute el siguiente comando para fijar la duración en 4 horas, en segundos (por ejemplo, 14 400).
    
    Windows: `atrdiag.exe -setDuration 14400`
    
    Mac: `sudo ./atrdiag -setDuration 14400`
4. Elimine el token ATR anterior con el siguiente comando:
    
    Windows: `atrdiag.exe -deleteAllATRs`
    
    Mac: `./atrdiag -deleteAllATRs`
5. A continuación, sobrescriba el token ATR existente.Abra Tableau Desktop.Tableau muestra el mensaje "La licencia ha cambiado".Haga clic en Salir para cerrar y volver a abrir automáticamente Tableau Desktop.
6. En el cuadro de diálogo de registro, haga clic en Activar y luego reactive Tableau Desktop en Tableau Server utilizando Administración de licencias basadas en inicio de sesión, que sobrescribirá el token existente.
7. Cierre Tableau Desktop y espere a que transcurra la duración del ATR (p. ej., 4 horas) para que el token del ATR caduque y se libere un asiento de usuario.No abra Tableau Desktop antes de que haya transcurrido la duración del ATR.Verifique que haya transcurrido la duración del ATR.El token ATR TTL End debería mostrar una fecha y hora en el futuro (por ejemplo, dentro de 4 horas).
    
    Windows: `atrdiag.exe`
    
    Mac: `./atrdiag`
8. Después de que expire el token ATR y pueda iniciar sesión correctamente en Tableau Server en un equipo nuevo.

#### Para devolver el equipo a un estado sin licencia

1. Abra un símbolo del sistema como administrador.
2. Vaya al directorio de binarios de Tableau (\\bin) usando el siguiente comando:
    
    `cd Program Files\Tableau\Tableau <version>\bin`
3. Ejecute el comando siguiente:
    
    Windows: `atrdiag.exe –deleteAllATRs`
    
    Mac: `./atrdiag.exe –deleteAllATRs`

**Nota:** De ese modo, solo se elimina el token ATR del equipo.No se libera ningún asiento de usuario.Un asiento de usuario solo se libera cuando caduca el token ATR eliminado.

### Sus credenciales de Tableau no son válidas

Al intentar activarla desde Tableau Desktop, puede aparecer el mensaje de error siguiente:

_Sus credenciales de Tableau no son válidas.Póngase en contacto con su administrador para restablecer la cuenta._

Este error aparece cuando no se reconoce la licencia de Tableau.Póngase en contacto con su administrador.

### El reloj de su equipo no está sincronizado con la hora actual

Al intentar activarla desde Tableau Desktop, puede aparecer el mensaje de error siguiente:

_El reloj de su equipo no está sincronizado con la hora actual.Sincronice el reloj de su equipo con la hora actual y luego intente activar Tableau._

Este error se muestra cuando el reloj de su equipo no está sincronizado con la hora actual.Sincronice el reloj de su equipo con un servidor de hora en Internet o active la sincronización horaria automática.