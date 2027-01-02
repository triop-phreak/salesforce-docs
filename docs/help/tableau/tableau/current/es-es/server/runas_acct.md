---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: af7203369fc24eea4ef0e662d9b4dc722b87ad1871af73ed3d9ce7f25f630e33
title: Cambiar la cuenta Ejecutar como servicio
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server/runas_acct.md
canonical_url: https://help.tableau.com/current/server/es-es/runas_acct.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 274af63d8bbe62cf75eceb83c9440b9523a9fcf4453d004e094cd740c084714e
description: Change and configure the Run As service account in Tableau Server.
---
[Saltar al contenido principal](#main-content)

# Cambiar la cuenta Ejecutar como servicio

En función del entorno y los requisitos de acceso a datos, es posible que quiera o deba cambiar la cuenta de servicio Ejecutar como. Hay dos escenarios principales en los que se cambia la cuenta Ejecutar como servicio:

- Sustitución de la cuenta predeterminada local Ejecutar como (NetworkService) por una cuenta de dominio. Si trabaja en un entorno donde la mayoría de las fuentes de datos se autentican en el contexto de Active Directory (seguridad integrada de Windows NT), tendrá que configurar la cuenta Ejecutar como servicio para que use una cuenta de dominio, no la cuenta local (NetworkService).
- Cambio de una cuenta de dominio Ejecutar como servicio existente por una cuenta diferente.

En este tema se describen ambos escenarios y se describe cómo actualizar la contraseña de la cuenta Ejecutar como servicio.

La cuenta que usa para la cuenta de servicio Ejecutar como no debe ser miembro de la cuenta de Administradores locales ni Administradores de dominio. En su lugar, recomendamos que utilice una cuenta de usuario de dominio que no sea un administrador para la cuenta de servicio Ejecutar como. El uso de una cuenta de dominio que no sea miembro de estos grupos de administradores es una práctica recomendada de seguridad y puede ayudar a evitar el acceso a determinadas fuentes de datos y carpetas. Para obtener información sobre las prácticas recomendadas para crear una cuenta de servicio Ejecutar como, consulte [Crear la cuenta Ejecutar como servicio](#best).

**Nota:** A partir de la versión 2023.3.x deTableau Server, si la cuenta Ejecutar como servicio está configurada para usar una cuenta de dominio, los administradores también deben configurar la lista de servidores permitidos que pueden acceder a los archivos mediante el comando `tsm configuration set`. La lista de permitidos limita el acceso a las fuentes de datos basadas en archivos a las rutas de directorio locales o compartidas especificadas. Para obtener más información y ver los pasos necesarios para configurar una lista de servidores permitidos, consulte [Lista de comprobación de mejora de la seguridad](https://help.tableau.com/current/server/es-es/security_harden.htm#11-configure-a-server-allowlist-for-filebased-data-sources).

## Sustituir la cuenta predeterminada local Ejecutar como (NetworkService) por una cuenta de dominio

Si va a reemplazar la cuenta de NetworkService predeterminada por una cuenta de dominio, se recomienda usar una cuenta dedicada para la cuenta Ejecutar como servicio. Siga estos pasos:

1. Crear la cuenta Ejecutar como servicio en Active Directory
2. Configurar Tableau Server para que use la cuenta Ejecutar como servicio

### Crear la cuenta Ejecutar como servicio

Siga estos procedimientos recomendados:

- Es importante comprender la manera en la que la cuenta de servicio Ejecutar como accede a los datos en nombre de los usuarios de su organización. En algunos casos, los usuarios pueden acceder inadvertidamente a datos para los que sus cuentas de usuario no tienen permiso explícito. Antes de crear una cuenta de servicio Ejecutar como, consulte [Acceso a datos con la cuenta Ejecutar como servicio](https://help.tableau.com/current/server/es-es/runas_access.htm).
- Cree una cuenta exclusiva en Active Directory para la cuenta Ejecutar como servicio de Tableau Server. En otras palabras, no use una cuenta existente. Usar una cuenta exclusiva garantiza que los recursos de datos a los que dé permiso para Tableau Server solo sean accesibles desde la cuenta Ejecutar como servicio de Tableau Server.
- La cuenta Ejecutar como servicio se usa para realizar consultas de usuarios y sobre la pertenencia a grupos en Active Directory. De forma predeterminada, la cuenta de Network Service y los usuarios del dominio predeterminado tienen permiso para realizar consultas en Active Directory. No restrinja los permisos de lectura o consulta de la cuenta Ejecutar como servicio.
- No use una cuenta con ningún tipo de permisos administrativos de dominio. Especialmente, cuando cree una cuenta en Active Directory, hágalo en el grupo de usuarios de dominio. No añada la cuenta que cree a ningún grupo de seguridad de Active Directory que eleve innecesariamente los permisos de esta.
- Conceda permiso a las fuentes de datos que haya en su directorio para esta cuenta. La cuenta que usará para la cuenta Ejecutar como servicio solo necesita acceso de lectura a las fuentes de datos y los recursos compartidos de la red adecuados.
- Si los usuarios de su organización se autentican con tarjetas inteligentes, deshabilite la opción de inicio de sesión con tarjeta inteligente para la cuenta Ejecutar como servicio.
- Si ha instalado Tableau Server en una unidad que no es la del sistema, tendrá que configurar la unidad del sistema para conceder permisos adicionales a la cuenta Ejecutar como servicio. La unidad del sistema es donde Windows está instalado. Por ejemplo, si instaló Windows en la unidad C:/, entonces la C:/ es la unidad del sistema. Si instala Tableau Server en cualquier otra unidad (D:/, E:/, etc.), tendrá que configurar permisos para la cuenta Ejecutar como servicio en la unidad del sistema. Consulte [](https://help.tableau.com/current/server/es-es/runas_confirm.htm)[Configuración de la cuenta Ejecutar como servicio necesaria](https://help.tableau.com/current/server/es-es/runas_confirm.htm) para obtener más información.

### Configurar la cuenta Ejecutar como servicio en Tableau Server

Después de crear la cuenta Ejecutar como servicio en Active Directory, configure Tableau Server para que use esta cuenta.

Use la interfaz de usuario web de TSM para configurar la cuenta Ejecutar como servicio por primera vez.

**Para configurar la cuenta Ejecutar como servicio**

1. Abra TSM en un navegador:
    
    https://<nombre-equipo-tsm>:8850. Para obtener más información, consulte [Iniciar sesión en la interfaz de usuario web de Tableau Services Manager](https://help.tableau.com/current/server/es-es/sign_in_tsm.htm).
2. Haga clic en la pestaña Seguridad y seleccione la pestaña Cuenta Ejecutar como servicio.
3. Seleccione Cuenta de usuario y escriba el nombre de usuario y la contraseña de la cuenta del servicio. Especifique el nombre de dominio como `domain\account`, donde el nombre de dominio es el nombre NetBIOS del dominio en el que reside el usuario:
    
    ![Ventana de configuración de cuenta de servicio Ejecutar como de Tableau Server Manager con Cuenta de usuario seleccionada.](/tableau/current/es-es/server/es-es/Img/tsm-ui-runas.PNG)
4. Haga clic en Guardar para verificar el nombre de usuario y la contraseña.
5. Cuando haya terminado, haga clic en Cambios pendientes y, luego, en Aplicar cambios y reiniciar.

Después de actualizar la cuenta Ejecutar como servicio, Tableau Server configurará automáticamente los permisos en el equipo local para la cuenta especificada.

## Cambiar una cuenta de dominio Ejecutar como servicio existente por una cuenta diferente

Para cambiar una cuenta de Ejecutar servicio de dominio existente por una cuenta diferente, debe aplicar permisos a esa cuenta nueva. Para aplicar los permisos a su nueva cuenta Ejecutar como servicio, primero debe restablecer los permisos aplicándolos a la cuenta de NetworkService predeterminada.

Antes de comenzar, compruebe que la cuenta nueva que usará para la cuenta Ejecutar como servicio cumpla los procedimientos recomendados descritos anteriormente en la sección [Crear la cuenta Ejecutar como servicio](#best).

Para este proceso es necesario que restablezca los servicios de Tableau Server dos veces, por lo que se recomienda que ejecute este proceso fuera de horas.

Usar la interfaz web de TSM

1. Abra TSM en un navegador:
    
    https://<nombre-equipo-tsm>:8850. Para obtener más información, consulte [Iniciar sesión en la interfaz de usuario web de Tableau Services Manager](https://help.tableau.com/current/server/es-es/sign_in_tsm.htm).
2. Haga clic en la pestaña Seguridad y seleccione la pestaña Cuenta Ejecutar como servicio.
3. En Cuenta de usuario, seleccione NT Authority\\NetworkService.
4. Haga clic en Guardar.
5. Cuando haya terminado, haga clic en Cambios pendientes y, luego, en Aplicar cambios y reiniciar.
6. Una vez reiniciado el servidor, abra TSM y desplácese hasta la pestaña Cuenta Ejecutar como servicio.
7. Seleccione Cuenta de usuario y escriba el nombre de usuario y la contraseña de la cuenta de servicio. Especifique el nombre de dominio como `domain\account`, donde el nombre de dominio es el nombre NetBIOS del dominio en el que reside el usuario:
    
    ![Ventana de configuración de cuenta de servicio Ejecutar como de Tableau Server Manager con Cuenta de usuario seleccionada.](/tableau/current/es-es/server/es-es/Img/tsm-ui-runas.PNG)
8. Haga clic en Guardar para verificar el nombre de usuario y la contraseña.
9. Cuando haya terminado, haga clic en Cambios pendientes y, luego, en Aplicar cambios y reiniciar.
10. Revoque los permisos de la cuenta anterior. Consulte [Revocar permisos de la cuenta Ejecutar como servicio](https://help.tableau.com/current/server/es-es/runas_change.htm).

Usar la interfaz de línea de comandos de TSM

1. Restablezca la configuración de NetworkService de la cuenta Ejecutar como servicio. Ejecute el comando siguiente:
    
    `tsm configuration set -k service.runas.username -v "NT AUTHORITY\NetworkService"`
2. Ejecute el siguiente comando para guardar este cambio y reiniciar:
    
    `tsm pending-changes apply`
3. Establezca la cuenta Ejecutar como servicio en la nueva cuenta. Ejecute los comandos siguientes:
    
    `tsm configuration set -k service.runas.username -v <domain\username>`
    
    `tsm configuration set -k service.runas.password -v "<password>"`
    
    Incluya la contraseña con comillas dobles para asegurarse de que los caracteres especiales de la cadena se procesan correctamente. Para ver la contraseña tal y como quedará almacenada, ejecute este comando:
    
    `tsm pending-changes list`
    
    La contraseña se validará con Active Directory. Si es válida, la contraseña se cifrará y se guardará. TSM no informará de si la operación ha sido correcta o incorrecta.
4. Ejecute el siguiente comando para guardar y reiniciar:
    
    `tsm pending-changes apply`
    
    Solución de problemas:

- Compruebe que el servidor se ha iniciado. Si se encuentra en estado degradado, es posible que haya introducido una contraseña incorrecta. Para ver la contraseña almacenada, ejecute el comando `configuration get`. Este comando descifrará y mostrará la contraseña en el shell. Ejecute el comando siguiente:
    
    `tsm configuration get -k service.runas.password`
    
    Si aparece la contraseña anterior, no ha escrito una contraseña válida.
- Escriba la contraseña correcta (vea el Paso 3) y, a continuación, ejecute el siguiente comando para guardar y reiniciar:
    
    `tsm pending-changes apply`

6. Revoque los permisos de la cuenta anterior. Consulte [Revocar permisos de la cuenta Ejecutar como servicio](https://help.tableau.com/current/server/es-es/runas_change.htm).

## Actualizar la contraseña de la cuenta Ejecutar como servicio

Si se ha actualizado la contraseña de la cuenta Ejecutar como servicio en Active Directory, debe actualizarla en Tableau Server. La contraseña de la cuenta Ejecutar como servicio está cifrada y almacenada en Tableau Server. Para obtener más información, consulte [Administrar secretos del servidor](https://help.tableau.com/current/server/es-es/security_secret_storage.htm).

Si ejecuta Tableau Server en una implementación distribuida, solo deberá actualizar la contraseña con TSM en el nodo inicial del clúster. TSM distribuirá esta configuración a cada nodo automáticamente.

Usar la interfaz web de TSM

1. Abra TSM en un navegador:
    
    https://<nombre-equipo-tsm>:8850. Para obtener más información, consulte [Iniciar sesión en la interfaz de usuario web de Tableau Services Manager](https://help.tableau.com/current/server/es-es/sign_in_tsm.htm).
2. Haga clic en la pestaña Seguridad y seleccione la pestaña Cuenta Ejecutar como servicio.
3. En Cuenta de usuario, escriba la contraseña de la cuenta de servicio.
4. Haga clic en Guardar para verificar la contraseña.
5. Cuando haya terminado, haga clic en Cambios pendientes y, luego, en Aplicar cambios y reiniciar.

Usar la interfaz de línea de comandos de TSM

1. Establezca la nueva contraseña. Ejecute el comando siguiente:
    
    `tsm configuration set -k service.runas.password -v "<password>"`
    
    Incluya la contraseña con comillas dobles para asegurarse de que los caracteres especiales de la cadena se procesan correctamente. Para validar que los caracteres especiales se introdujeron correctamente, ejecute el siguiente comando para ver la contraseña como se almacenará:
    
    `tsm pending-changes list`
    
    La contraseña se validará con Active Directory. Si es válida, la contraseña se cifrará y se guardará. TSM no informará de si la operación ha sido correcta o incorrecta.
2. Ejecute el siguiente comando para guardar y reiniciar:
    
    `tsm pending-changes apply`
    
    Solución de problemas:

- Compruebe que el servidor se ha iniciado. Si se encuentra en estado degradado, es posible que haya introducido una contraseña incorrecta. Para ver la contraseña almacenada, ejecute el comando `configuration get`. Este comando descifrará y mostrará la contraseña en el shell. Ejecute el comando siguiente:
    
    `tsm configuration get -k service.runas.password`
    
    Si aparece la contraseña anterior, no ha escrito una contraseña válida.
- Escriba la contraseña correcta (consulte el Paso 1) y, a continuación, ejecute el siguiente comando para guardar y reiniciar:
    
    `tsm pending-changes apply`

### Solución de problemas: actualizar la contraseña en la consola de Microsoft Services

En algunos casos, es posible que vea errores de servicio después de actualizar la contraseña de la cuenta Ejecutar como servicio. En ese caso, es posible que necesite actualizar manualmente la contraseña en el servicio Tableau Server Services Manager. Actualice la contraseña en la consola de administración de Microsoft Services.

Si ejecuta Tableau Server en una implementación distribuida, debe ejecutar el siguiente procedimiento en cada nodo del clúster.

1. Detenga Tableau Server.
    
    - Para usar la interfaz de línea de comandos de TSM, ejecute los siguientes comandos:
        
        `tsm stop`
    - Para usar la interfaz de usuario web TSM, en la parte superior derecha de la página, haga clic en la lista desplegable situada junto al estado y, a continuación, haga clic en Detener Tableau Server:
        
        ![Menú desplegable con la opción Iniciar Tableau Server seleccionada.](/tableau/current/es-es/server/es-es/Img/tsm-ui-stop-server.png)
2. Abra el complemento Servicios MMC en el equipo con Windows que ejecuta Tableau Server.
3. Haga doble clic en el servicio Tableau Server Services Manager para abrir la página de propiedades.
4. En la página Propiedades de Tableau Server Services Manager, haga clic en la pestaña Iniciar sesión y, a continuación, escriba la contraseña de la cuenta de servicio.
5. Haga clic en Aplicar y, a continuación, en Aceptar.
6. Reinicie el servicio Tableau Server Services Manager; para ello, haga clic con el botón secundario en el nombre del servicio y, a continuación, haga clic en Reiniciar.
7. Inicie Tableau Server.
    
    - Para usar la interfaz de línea de comandos de TSM, ejecute los siguientes comandos:
        
        `tsm start`
    - Para usar la interfaz de usuario web de TSM, en la parte superior derecha de la página, haga clic en la lista desplegable situada junto al estado y, a continuación, haga clic en Iniciar Tableau Server.

## Tareas relacionadas

La cuenta Ejecutar como servicio es fundamental en muchas operaciones de Tableau Server, especialmente las relacionadas con el acceso remoto a datos. Para evitar errores de acceso, revise estas tareas y visite los vínculos de las que sean relevantes para su situación.

- Si ejecuta Tableau Server en una organización con varios dominios de Active Directory, consulte [](https://help.tableau.com/current/server/es-es/runas_domain.htm)[Requisitos de confianza de dominios para implementaciones de Active Directory](https://help.tableau.com/current/server/es-es/runas_domain.htm).
- Habilitar el inicio de sesión único de Kerberos requiere configuración adicional relacionada con la cuenta Ejecutar como servicio. Para habilitar el inicio de sesión único de Kerberos con Tableau Server, consulte [](https://help.tableau.com/current/server/es-es/kerberos.htm)[Kerberos](https://help.tableau.com/current/server/es-es/kerberos.htm).
- Habilitar la suplantación requiere configuración adicional relacionada con la cuenta Ejecutar como servicio. Para implementar y habilitar la suplantación con Microsoft SQL Server, consulte [](https://help.tableau.com/current/server/es-es/impers_SQL.htm)[Suplantar con credenciales SQL incrustadas](https://help.tableau.com/current/server/es-es/impers_SQL.htm).
- Si ha instalado Tableau Server en una unidad que no es la del sistema, tendrá que establecer manualmente algunos permisos para la cuenta Ejecutar como servicio. Consulte [](https://help.tableau.com/current/server/es-es/runas_confirm.htm)[Configuración de la cuenta Ejecutar como servicio necesaria](https://help.tableau.com/current/server/es-es/runas_confirm.htm) para obtener más información.
- En caso de que haya cambiado la cuenta Ejecutar como servicio, se recomienda anular los permisos de la cuenta anterior. Consulte [Revocar permisos de la cuenta Ejecutar como servicio](https://help.tableau.com/current/server/es-es/runas_change.htm).
- Si la organización usa una solución de proxy de reenvío, puede que necesite volver a configurar las opciones de LAN local en Tableau Server con la cuenta Ejecutar como servicio. Para obtener más información, consulte [Configurar un servidor proxy de reenvío](https://help.tableau.com/current/server/es-es/proxy.htm#Configur2). En esta situación, la cuenta Ejecutar como servicio también debe estar configurada temporalmente como la cuenta de inicio de sesión para el Controlador administrativo de Tableau Server en operaciones de clave de producto. Consulte [Configurar operaciones de clave de producto con proxy de reenvío](https://help.tableau.com/current/server/es-es/activate_proxy.htm).
- Si utiliza Resource Monitoring Tool en su empresa, la cuenta de servicio Ejecutar como se puede utilizar para autenticar y recopilar información de hardware. Al actualizar una cuenta de ejecución, confirme la conectividad entre RMT y Tableau Server en la configuración del entorno de RMT:
    1. Inicie sesión en RMT como administrador.
    2. Vaya a la página Entornos (Administrador > Entornos).
    3. Haga clic en Editar para el entorno que se actualizó.
    4. En la lista Servidores, confirme que cada servidor muestra el Servicio de agente como Conectado. Pase el cursor sobre el estado Conectado para ver una marca de tiempo del último mensaje de latido recibido.