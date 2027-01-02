---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8c727301ed54d425a88eeecf1343bac8e9d1e455ed227cb7ea4cc49251512155
title: Archivos de registro de Content Migration Tool de Tableau
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/cmt-logfiles.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/cmt-logfiles.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fdfe0f9a48e05b4be2adec3fb6ae78c7d57328426f16d8166951baa3ad4d05c2
description: Find Content Migration Tool log files to troubleshoot migration problems.
products:
  - Tableau Advanced Management
---
[Saltar al contenido principal](#main-content)

# Archivos de registro de Content Migration Tool de Tableau

Content Migration Tool de Tableau genera archivos de registro cuando ejecuta migraciones. Pueden ser útiles para solucionar problemas.

**Nota:** Para obtener información sobre todos los Content Migration Tool ajustes, consulte [Configuración de Content Migration Tool de Tableau](https://help.tableau.com/current/server-linux/es-es/cmt-settings.htm).

## Ubicación del archivo de registro de Content Migration Tool

Para encontrar los archivos de registro de Content Migration Tool dentro de la carpeta Content Migration Tool:

1. Inicie Content Migration Tool.
2. Haga clic en Help y Settings:
    
    ![La opción Configuración en el menú desplegable Ayuda.](/tableau/current/es-es/server-linux/es-es/Img/cmt-help-settings.png)
3. En el cuadro de diálogo Settings , haga clic en Open Log Folder:
    
    ![Un cursor se desplaza sobre el botón azul denominado "Abrir carpeta de registro".](/tableau/current/es-es/server-linux/es-es/Img/cmt-logfile-folder.png)
    
    Se abre una ventana con los archivos de registro.

Si está trabajando con el Servicio de asistencia de Tableau y se le pide que envíe archivos de registro, comprímalos antes de enviarlos. Para obtener más información sobre el envío de archivos de registro a Tableau, consulte la [Base de conocimientos de Tableau](https://kb.tableau.com/articles/howto/alternative-method-for-sending-large-files?lang=es-es).

## ¿Quién puede hacer esto?

Normalmente, las tareas enumeradas anteriormente solo las puede realizar un usuario con acceso de administrador en el equipo.