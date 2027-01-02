---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bed76823804d6f5cf550464869fc15b7eb3ee29eff87f5a56cf544d51df6992a
title: "Actualización de varios nodos: Ejecutar el script de actualización"
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server/server-upgrade-baseline-multinode-run-script.md
canonical_url: https://help.tableau.com/current/server/es-es/server-upgrade-baseline-multinode-run-script.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 961d465349fbce2e77f56137b24bc62e4c8c2cb4dfe2c6b957e34ea888d42250
description: Run the upgrade script during a multi-node Tableau Server upgrade.
---
[Saltar al contenido principal](#main-content)

# Actualización de varios nodos: Ejecutar el script de actualización

**Nota importante:** Para los entornos que usan la autenticación de Active Directory, la cuenta que ejecuta el script de actualización debe ser un usuario de dominio. Este usuario también debe ser miembro del grupo de administradores locales en el nodo inicial. Ejecutar el script con una cuenta local que no forma parte del dominio produce un error de comunicación de Active Directory.

## Ejecutar el script de actualización

1. Una vez que haya instalado la nueva versión _en cada nodo del clúster_, ejecute el script de actualización en el nodo inicial. Si Tableau Server se está ejecutando, el script se lo hará saber y le preguntará si desea detenerlo. Tableau Server debe detenerse para completar el script de actualización.
    
    Si la última página del programa de instalación sigue abierta, puede seleccionar Iniciar el script de actualización automáticamente para abrir una ventana de comandos y ejecutar el script. También puede ejecutar el script directamente desde una línea de comando.
    
    **Nota:** Si se produce un error en el script de actualización, los detalles sobre la visualización del error aparecen en la ventana de comandos y puede volver a ejecutar el script para intentar la actualización de nuevo. El script se reinicia en el momento en que falló. Esto ahorra tiempo y es un buen primer paso si se produce un error en la actualización. Para obtener más información, consulte [La actualización falla](https://help.tableau.com/current/server/es-es/trouble_install_upgrade.htm#CheckpointUpgradeTroubleshooting).
    
    - Para ejecutar el script de actualización desde el programa de instalación:
        
        1. Seleccione Iniciar el script de actualización automáticamente y haga clic en Aceptar:
            
            ![Un cuadro de diálogo que indica que la actualización de Tableau Server aún está en curso.](/tableau/current/es-es/server/es-es/Img/tsm-installer-win_wix-tsm-to-tsm-upgrade-final-runscript.png)
        2. Se abrirá una ventana de comandos para el script. Como inició sesión con un usuario con derechos de administrador local, el script se ejecutará con sus credenciales. Si se le solicita, introduzca su contraseña.
        
        Al hacer clic en Aceptar, se cerrará el diálogo del programa de instalación. Si ha desmarcado la opción de ejecutar automáticamente el script de actualización, deberá ejecutarlo manualmente desde la línea de comandos.
    - Para ejecutar el script de actualización desde un símbolo del sistema:
        
        1. Abra una línea de comando como administrador.
            
            Debe abrir una nueva ventana de comandos porque el programa de instalación actualiza la ruta de acceso para la nueva instalación.
        2. Vaya al directorio de scripts para obtener la nueva versión que acaba de instalar.
            
            El directorio predeterminado es:
            
            `C:\Program Files\Tableau\Tableau Server\packages\scripts.<version_code>\`
        3. Ejecute el script de actualización:
            
            `upgrade-tsm`
            
            Como inició sesión con un usuario con derechos de administrador local, el script se ejecutará con sus credenciales. Si se le solicita, introduzca su contraseña. Puede especificar otro usuario y otra contraseña mediante las opciones `--username` y `--password`.
            
            Para ver todas las opciones para el script upgrade-tsm, utilice la opción `-h`:
            
            `upgrade-tsm -h`
        
        El script de actualización tardará un tiempo en finalizar.
2. Una vez finalizado el script de actualización, inicie Tableau Server. Puede hacer esto desde la interfaz de usuario web de TSM o desde un símbolo del sistema:
    
    - En TSM, haga clic en Tableau Server se ha detenido e Iniciar Tableau Server:
        
        ![Menú desplegable con la opción Iniciar Tableau Server seleccionada.](/tableau/current/es-es/server/es-es/Img/tsm-ui-start-server.png)
    - En un símbolo del sistema:
        
        1. Abra un nuevo símbolo del sistema como administrador.
        2. Introduzca este comando:
            
            `tsm start`

Continuar con [Comprobar la actualización de Tableau Server](https://help.tableau.com/current/server/es-es/server-upgrade-baseline-verify-ug.htm).