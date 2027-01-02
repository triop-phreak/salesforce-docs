---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c36898fdabff49785901bf9bd0466544bff098bafbd5e67805e7a3b62d342f61
title: Instalar el cliente de Windows
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/to_bridge_window_install.md
canonical_url: https://help.tableau.com/current/online/es-es/to_bridge_window_install.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f384e1a03367b516eee98b7017a84bda36b70a62f4fdc5b018439fb7bef8d504
description: Install and upgrade the Tableau Bridge Windows client.
products:
  - Tableau Cloud
---
[Saltar al contenido principal](#main-content)

# Instalar el cliente de Windows

Para instalaciones de Windows, Tableau recomienda instalar el cliente de Bridge en un equipo dedicado detrás de su firewall para que no compita con los recursos de otras aplicaciones.Solo se puede instalar un cliente en un equipo.

### Requisitos del cliente de Bridge

Los siguientes son los requisitos de acceso y administración para el cliente Bridge.

- Se requiere la interfaz de usuario del cliente Bridge para realizar el inicio de sesión interactivo en Tableau Cloud.
- Un _Perfil del usuario_ en la unidad de arranque para almacenar el contenido de `My Tableau Bridge Repository.`
- El usuario que inicia sesión debe ser el administrador local del equipo (o equivalente) para poder ejecutar el cliente Bridge en modo Servicio.
- Acceso a la bóveda del sistema operativo específica del usuario de inicio de sesión actual para almacenar:
    - Tokens de inicio de sesión del servidor en línea específicos del usuario de inicio de sesión actual de la sesión de Windows.
    - Credenciales de conexión de datos (información de inicio de sesión simple) para solicitudes de extracción remota.

### Recomendaciones del sistema

Bridge está disponible para el sistema operativo Windows.También puede instalar el cliente en una máquina virtual.Para obtener más información sobre las versiones de Windows compatibles y otras recomendaciones, consulte [Planificar la implementación de Bridge](https://help.tableau.com/current/online/es-es/to_bridge_scale.htm).[Planificar la implementación de Bridge](https://help.tableau.com/current/online/es-es/to_bridge_scale.htm)

## Instalar Bridge

Siga el procedimiento que se indica a continuación para instalar el cliente de Bridge en Windows.No necesita una clave de producto de Tableau para instalar o usar el cliente.

1. Descargue el instalador de la página [Descargas](https://www.tableau.com/es-es/support/releases/bridge) en el sitio web de Tableau.Recomendamos descargar la última versión que aparece en la página para aprovechar las actualizaciones de seguridad y funcionalidades más recientes.
2. Ejecute el instalador.Puede instalar el cliente utilizando una cuenta de servicio de Windows compartida.
    
    La cuenta que se utiliza para ejecutar el cliente es la cuenta que inició sesión en Windows en el momento de la configuración.
    
    Si el cliente está configurado con una cuenta de usuario local individual, no puede cambiar la cuenta a una cuenta de servicio compartido sin reinstalar Bridge.Para cambiar la cuenta, desinstale Bridge como usuario actual, inicie sesión en la cuenta de servicio compartido y luego reinstale y configure Bridge.
    
    Para el modo Servicio, requiere que la cuenta de usuario de Windows sea miembro del grupo de administradores local del equipo.Además, para actualizar las fuentes de datos basadas en archivos, la cuenta debe tener acceso de dominio a la unidad compartida de red donde se alojan los datos de archivos.
3. Cuando se le solicite, acepte el acuerdo de licencia para continuar.
4. (Opcional) Haga clic en Personalizar para personalizar la instalación.Puede cambiar cualquiera de las opciones siguientes:
    
    - **Ubicación de la instalación:** puede especificar otra ubicación para instalar el cliente.A menos que el administrador de Windows haya cambiado explícitamente la configuración de perfil predeterminada del usuario, los directorios TEMP y los perfiles de usuario se ubicarán en la unidad del sistema (p. ej., C:), incluso si el cliente Bridge está instalado en una unidad separada (p. ej., D:).Esta es una consideración importante para la planificación de la capacidad y el rendimiento del disco duro.Para obtener más información, consulte [Planificación del espacio en disco para Windows](https://help.tableau.com/current/online/es-es/to_bridge_scale.htm#disk-windows).
    - **Crear un acceso directo en el escritorio:** desactive la casilla de verificación si no desea crear automáticamente un acceso directo a Bridge en el escritorio.
    - **Crear un acceso directo en el menú Inicio:** desactive la casilla de verificación si no desea crear automáticamente un acceso directo a Bridge en el menú Inicio.
    - **Habilitar la generación de informes de errores:** si se produce algún problema y Bridge se cierra de manera inesperada, los registros y archivos de volcado de memoria relativos al bloqueo se generan y se envían a Tableau.Para desactivar esta opción, desactive esta casilla de verificación durante la instalación.También puede desactivar esta opción (o volver a activarla) en el cliente tras la instalación.Para obtener más información, consulte [Informes de errores](#error_reports).
5. Haga clic en Instalar para iniciar la instalación del cliente.

Una vez instalado el cliente, puede iniciarlo haciendo doble clic en el acceso directo de Bridge del escritorio o bien desde Tableau Desktop (si está instalado en el mismo equipo que Bridge).

### Acerca de Mi repositorio de Tableau Bridge

Como parte de la instalación de Bridge, se crea una carpeta llamada **Mi repositorio de Tableau Bridge** en el equipo en el que está instalado el cliente.Esta carpeta de repositorio contiene subcarpetas, como **Registros** y **Configuración**, que Bridge necesita para funcionar correctamente.

La carpeta del repositorio se crea en la carpeta Documentos: _\\Users\\<usuario>\\Documentos\\Mi repositorio de Tableau Bridge_.

**Importante:** Se recomienda no cambiar la carpeta que Bridge utiliza como repositorio.

## Actualizar Bridge

Mantenerse al día con la versión más reciente de Bridge garantiza que pueda aprovechar nuevas funcionalidades, actualizaciones de seguridad y correcciones de rendimiento.En función de su entorno y sus necesidades de redundancia, elija uno de los tres métodos siguientes para actualizar.

### Método 1: Actualización paralela (recomendada)

Use este método para grupos con un solo cliente de Bridge cuando necesite minimizar el tiempo de inactividad y garantizar un estado de reserva.Esto implica instalar la nueva versión en un hardware independiente.

**Para realizar una actualización paralela:**

1. **Instalar el nuevo cliente**: Instale el cliente de Tableau Bridge más reciente en un equipo nuevo (consulte la sección [Instalar Bridge](https://help.tableau.com/current/online/es-es/to_bridge_install.htm)).
2. **Unirse al grupo**: agregue este nuevo cliente al mismo grupo que su cliente existente.(Consulte [Configurar grupos](https://help.tableau.com/current/online/es-es/to_enable_bridge_live_connections.htm)).
3. **Detener el cliente antiguo**: En el equipo antiguo, detenga el cliente de Bridge:

- Si se ejecuta en **modo Servicio**: cambie el modo a **Aplicación** en la esquina inferior izquierda para asegurarse de que el servicio se detenga por completo.
- Seleccione **Configuración** > **Salir**.

1. **Validar**: Supervise el estado de sus trabajos de Bridge para asegurarse de que el nuevo cliente sea estable.
2. **Retirar**: una vez confirmada la estabilidad, elimine el cliente antiguo del grupo:

- Abra la configuración del grupo en Tableau Cloud, identifique el equipo antiguo y haga clic en **Eliminar**.

- **Limpieza**: Espere a que transcurra el período de espera de la actualización de extracción (el valor predeterminado es de 24 horas) antes de retirar o reutilizar el hardware antiguo.

### Método 2: Actualizar un grupo con varios clientes

Si su grupo ya contiene varios clientes activos, la redundancia inherente del grupo le permite actualizar in situ sin hardware adicional.

**Para actualizar de forma segura:**

1. **Actualizar un cliente**: Seleccione un equipo del grupo y siga los pasos de **Actualización no paralela** a continuación.
2. **Aislar para probar**: Una vez que el primer cliente se haya actualizado y vuelva a estar en línea, detenga temporalmente los demás clientes (más antiguos) del grupo para forzar los trabajos a través de la nueva versión.

**Nota:** Para detenerlos, cambie del modo **Servicio** al modo **Aplicación** y, a continuación, seleccione **Configuración** > **Salir**.

1. **Supervisar**: Valide el estado de los trabajos de Bridge en el cliente actualizado.
2. **Completar el grupo**: Una vez confirmada la estabilidad, repita el proceso de actualización en los equipos restantes del grupo.

### Método 3: Actualización no paralela (un solo equipo)

Si no puede usar hardware independiente y debe actualizar en el equipo existente, siga estos pasos.

**Advertencia:** Los trabajos de Bridge no se ejecutarán durante este proceso, y no tendrá una comparación en paralelo de la estabilidad.

**Para actualizar en un solo equipo**:

1. **Salir del cliente actual**: \* Si se ejecuta en el **modo Servicio**, cambie primero al modo **Aplicación** para detener el servicio en segundo plano.

- Seleccione **Configuración** > **Salir**.

1. **Instalar la actualización**: Ejecute el instalador de la nueva versión de Tableau Bridge.Sobrescribirá la versión existente al tiempo que mantiene su configuración.
2. **Reiniciar**: Tras la instalación, el cliente se iniciará automáticamente.Si ha utilizado anteriormente el **modo Servicio**, vuelva a cambiar el botón de alternancia a **Servicio**.

### Verificación posterior a la actualización

Independientemente del método utilizado, compruebe siempre lo siguiente después de actualizar:

- **Modo**: Asegúrese de que el cliente esté en el modo correcto (servicio o aplicación).
- **Estado**: Confirme que el cliente muestra “Conectado” y “Listo” en la interfaz de Bridge.
- **Tiempos de espera**: En el caso de los clientes eliminados, consulte su [dataSourceRefreshSettings](https://help.tableau.com/current/online/es-es/to_sync_change_computer_site.htm) si ha personalizado el tiempo de espera predeterminado de 24 horas.

## Informes de errores

Para ayudar a mejorar Bridge, envíe automáticamente informes de errores a Tableau.Los informes de errores están formados por los archivos de volcado de memoria relativos al bloqueo que se envían a Tableau cuando el cliente de Bridge se cierra de manera inesperada (bloqueo).Tableau utiliza estos archivos para identificar y resolver los problemas que pueden provocar que el cliente se cierre de manera inesperada.

**Importante:** desactive esta opción si sus datos están sujetos a alguna normativa de privacidad.

### Qué es un informe de errores

El paquete cifrado se compone de los siguientes archivos: archivos de volcado de memoria relativos al núcleo o al bloqueo y archivos de manifiesto de extensión relacionados con el bloqueo.

Los archivos pueden incluir, entre otros, los datos siguientes:

- Información específica de la máquina.Por ejemplo: hardware, sistema operativo, dominio, etc.
- Una instantánea del contenido de la memoria en el momento del bloqueo.Por ejemplo, qué fuentes de datos tenían extracciones actualizadas, qué fuentes de datos tenían consultas en tiempo real, etc.
- La información que Bridge estaba procesando en el momento del bloqueo, incluida la información que identifica al cliente, que puede usarse para corregir el error.Por ejemplo, quién está usando Bridge y con qué sitio, el nombre del cliente en el que el usuario tiene la sesión iniciada, etc.

Para obtener más información sobre cómo trata Tableau la información confidencial, consulte la [Política de privacidad de Tableau Software](https://www.tableau.com/es-es/privacy) en el sitio web de Tableau.

### Configurar la generación automática de informes de errores

Puede configurar Bridge para que envíe informes de errores automáticamente bien durante el proceso de instalación del cliente, bien tras la instalación directamente en el cliente.

#### Habilitar la opción de generación automática de informes de errores durante la instalación del cliente

Durante la instalación, la opción para enviar automáticamente informes de errores desde el cliente está seleccionada de manera predeterminada.Sin embargo, puede desactivarla.

![Una pantalla de instalación de Tableau Bridge con opciones para crear accesos directos en el escritorio y habilitar informes de errores.](/tableau/current/es-es/online/es-es/Img/bridge_installer_error_reporting_WOdriver.png)

#### Deshabilitar la opción de generación automática de informes de errores en el cliente

Si ha decidido usar la opción predeterminada durante el proceso de instalación y más adelante decide que no quiere permitir que se envíen informes de errores automáticamente, puede modificar esta opción en el menú del cliente.

![El menú de configuración de Tableau Bridge que ofrece la opción de enviar informes de errores.](/tableau/current/es-es/online/es-es/Img/bridge_send_error_reports.png)

## Instalar Bridge desde la línea de comandos

Para instalar el cliente de Bridge desde la línea de comandos, debe ser un administrador local en el equipo en cuestión.

### Sintaxis general de la línea de comandos

La sintaxis para ejecutar el instalador de Bridge desde la línea de comandos es la siguiente:

`tableauBridge<installer_name>.exe /option1 /option2 PROPERTY1 PROPERTY2`

Aquí tiene algunas notas sobre la sintaxis anterior:

- El archivo `tableau<installer_name>.exe` es el instalador de cliente del producto y la versión que va a instalar.
- Las opciones especifican cómo debe ejecutarse el proceso de instalación.Por ejemplo, si debe mostrar el resultado durante la instalación y si debe crear archivos de registro.
- Las opciones de propiedades especifican opciones de configuración que debe aplicar el instalador durante el proceso de instalación.

#### Ejemplo de comando del instalador

En el siguiente ejemplo se muestra un comando del instalador con algunas opciones y configuraciones de las propiedades.

`TableauBridge-20232.23.0611.2007-x64.exe/quiet /passive ACCEPTEULA=1`

Debe ejecutar el comando desde el directorio en el que se encuentra el archivo .exe o bien debe especificar una ruta completa a la ubicación de dicho archivo en el equipo.No ejecute el instalador desde un directorio compartido de la red.En su lugar, descargue el archivo .exe a un directorio del equipo en el que desee instalar el cliente.

### Opciones y propiedades del instalador

Puede especificar una o más opciones en la línea de comandos del instalador.

#### Opciones del instalador

Aquí tiene un par de notas sobre las opciones: 

- Cada opción tiene como prefijo una barra diagonal (/).
- Las opciones deben ir antes de las propiedades.

<table class="simple-table"><colgroup><col style="width: 25%;"><col></colgroup><tbody><tr><th>Opción</th><th>Descripción</th></tr><tr><td><code>quiet</code></td><td>Ejecuta el instalador sin mensajes (estado o progreso de la instalación) y sin que sea necesaria la interacción del usuario.El cliente no se inicia cuando se completa la instalación.</td></tr><tr><td><code>passive</code></td><td>Ejecuta el instalador y muestra los cuadros de diálogo y el estado de la instalación.No solicita al usuario que escriba datos.El cliente se inicia una vez que la instalación se haya completado.</td></tr><tr><td><code>norestart</code></td><td>Elimina cualquier intento de reinicio.De forma predeterminada, el instalador muestra un mensaje antes de reiniciar el equipo, excepto si ejecuta el instalador en el modo silencioso.</td></tr><tr><td><code>log "<em>logfile.txt</em>"</code></td><td>Registra la información de la instalación en la ruta y el archivo especificados.Especifique la ruta y el nombre de archivo, como <code>/log "c:\logs\logfile.txt"</code>.El archivo de registro predeterminado está en el directorio del sistema <code>%TEMP%</code>.</td></tr><tr><td><code>repair</code></td><td>Ejecute el instalador para reparar una instalación existente de Bridge.</td></tr><tr><td><code>h</code></td><td>Ayuda: muestra opciones y propiedades del instalador.</td></tr></tbody></table>

#### Propiedades del instalador

También puede incluir una o más propiedades en la línea de comandos del instalador.

Aquí tiene algunas notas sobre las propiedades:

- Todas estas propiedades se pueden usar para la instalación inicial del cliente,pero no para actualizar la configuración después de dicha instalación.
- Los nombres de propiedad distinguen mayúsculas de minúsculas.
- No hay espacios a ningún lado del signo igual.
- Cada conjunto de propiedades está delimitado con un espacio.
- Las propiedades deben ir después de las opciones.

<table class="simple-table" style="width: 100%;"><colgroup><col title="1" style="width: 22%;"><col title="2" style="width: 40%;"><col></colgroup><tbody><tr><th>Propiedad</th><th>Descripción</th><th>Valor</th></tr><tr><td><code>ACCEPTEULA</code></td><td>Acepta el Acuerdo de licencia de usuario final (EULA).Si no establece esta opción en <code>1</code>, no se podrá instalar Bridge en modo silencioso.</td><td>1=Aceptar<br>0=No aceptar (predeterminado)</td></tr><tr><td><code>CRASHDUMP</code></td><td>Puede establecer esta opción en "1" para que se envíen automáticamente informes de errores a Tableau cuando el cliente se bloquee y ayudar a mejorar Bridge.Para obtener más información, consulte <a href="#error_reports" class="xref">Informes de errores</a>.</td><td>1=Sí (predeterminado)<br>0=No</td></tr><tr><td><code>DESKTOPSHORTCUT</code></td><td>Permite crear un acceso directo en el escritorio.</td><td>1=Sí (predeterminado)<br>0=No</td></tr><tr><td><code>DRIVERDIR</code></td><td>Especifique un directorio de instalación (que no sea el predeterminado) para los controladores de base de datos.Esta opción crea el directorio y una entrada en el Registro HKEY_LOCAL_MACHINE\.La ubicación predeterminada de los controladores es C:\Program Files\Tableau\Drivers.</td><td>Por ejemplo, una ruta de acceso como <code>D:\Drivers</code></td></tr><tr><td><code>INSTALLDIR</code></td><td><p>Especifique un directorio de instalación que no sea el predeterminado.</p><p>Si especifica un directorio personalizado para la ubicación de la instalación y tiene pensado instalar otras versiones más adelante en la misma ubicación, debe indicar una subcarpeta específica de la versión en la que efectuar la instalación.En caso contrario, debe desinstalar primero la versión anterior.</p><p>No se admiten las instalaciones en paralelo de varias versiones en el mismo subdirectorio.</p></td><td>Por ejemplo, una ruta de acceso como <code>D:\Software\Tableau Bridge</code>.</td></tr><tr><td><code>SKIPAPPLICATIONLAUNCH</code></td><td>Puede establecer esta opción en "1" para evitar que la nueva aplicación se abra automáticamente cuando el proceso de instalación finalice.Esta opción se aplica a instalaciones manuales.No procede en instalaciones silenciosas, ya que Tableau Bridge no se abre automáticamente en este tipo de instalaciones.</td><td>1=Sí<br>0=No (predeterminado)</td></tr><tr><td><code>STARTMENUSHORTCUT</code></td><td>Permite crear una entrada de Tableau Bridge en el menú Inicio de Windows.</td><td>1=Sí (predeterminado)<br>0=No</td></tr></tbody></table>

## Desinstalar Bridge

Aunque al instalar una versión más reciente no es necesario desinstalar versiones anteriores del cliente de Bridge, puede desinstalar Tableau Bridge 2018.2 y versiones posteriores si ya no las necesita en el equipo.

El método principal para desinstalar el cliente es mediante el Panel de control de Windows.

También puede usar el siguiente procedimiento para desinstalar Bridge desde la línea de comandos.

1. Abra el símbolo del sistema como administrador.
2. En la ubicación en la que se ha instalado el archivo .exe, ejecute el siguiente comando:
    
    `tableau<installer_name>.exe /uninstall /quiet`