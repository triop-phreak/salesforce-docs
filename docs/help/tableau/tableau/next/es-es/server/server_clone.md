---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fcdd57a2d8f300ad4867ba4289227529076f4a9398390e674fefd971d102cad5
title: Clonar Tableau Server
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/server/server_clone.md
canonical_url: https://help.tableau.com/v0.0/server/es-es/server_clone.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f187aec3eb3915fd441298dddb6ad9a8309670f6d812590b38a6eac1e63ae731
description: Clone a Tableau Server deployment using the tsm settings clone command.
---
[Saltar al contenido principal](#main-content)

# Clonar Tableau Server

A partir de la versión 2022.3 de Tableau Server, un nuevo comando tsm le permite crear una copia de la configuración y la topología de una implementación de Tableau Server y utilícela para crear una réplica exacta de la implementación original. El comando `tsm settings clone` crea un conjunto de archivos (la "carga de clonación") que incluye ajustes, secretos, configuración y topología, incluidos los puertos que se utilizan e información sobre servicios externos.

## Consideraciones sobre seguridad

El comando `tsm settings clone` genera un conjunto de archivos (la "carga de clonación") que contiene todos los secretos generados por Tableau Server, así como los proporcionados por el administrador del servidor durante la configuración, incluido un almacén de claves que contiene pares de claves y certificados. Es extremadamente importante para la seguridad que mantenga segura la carga útil del clon y la ubicación de salida. Para facilitar esto:

- Si el directorio de salida no existe, tsm lo creará con acceso restringido al usuario que ejecuta el comando `tsm settings clone`.
- Si el directorio de salida existe cuando ejecuta el comando, tsm confirmará que es propiedad del usuario que ejecuta el comando y que los permisos están limitados solo a ese usuario. Si el directorio no tiene los permisos esperados, aparece un mensaje:
    
    The output directory '<path/to/directory>' exists, but must be restricted to owner only.

## Limitaciones de la carga útil del clon

- La versión de Tableau Server clonado debe coincidir con la versión que se está creando. No puede instalar una versión más nueva de Server utilizando una carga de clonación de una versión anterior.

## Usar el comando de clonación para crear una copia de Tableau Server

Crear una copia clonada de Tableau Server es un proceso de varios pasos, siendo los dos pasos de alto nivel:

1. Crear una carga útil clonada desde la instalación de Tableau Server que desea duplicar.
2. Use la carga de clonación para instalar una segunda implementación de Tableau Server. Usted es responsable de hacer coincidir la topología de las dos instalaciones, agregando nodos adicionales para que coincidan con la implementación original.

### Creación de la carga útil del clon

Para generar un conjunto de archivos (carga de clonación) que contienen los ajustes de configuración y topología para Tableau Server, utilice el comando `[tsm settings clone](https://help.tableau.com/v0.0/server/es-es/cli_settings_tsm.htm#TSMSettingsClone)`. El comando toma un solo argumento, el directorio de salida donde se debe guardar el conjunto de archivos:

tsm settings clone --output-directory <output\_directory>

Una vez que se crea la carga del clon, puede usarla al instalar una nueva instancia de Tableau Server con la misma configuración y topología de la instalación de origen.

### Uso de la carga útil de clonación para crear una copia de Tableau Server

Al instalar Tableau Server en Windows, el administrador del servidor debe seguir los siguientes pasos:

1. Seleccione la variable de entorno `CLONE_ARTIFACT_DIR` para apuntar a la ubicación de la carga útil del clon.
2. Ejecute el programa de instalación de Tableau Server como administrador.
    
    No inicialice Tableau Server si su topología incluye nodos adicionales. Debe agregar esos nodos antes de completar el proceso de inicialización de Tableau Server.
3. Opcional: Agregue nodos de trabajo
    
    Después de inicializar TSM (pero antes de inicializar Tableau Server), el administrador debe agregar nodos adicionales si la topología original tenía más de 1 nodo.
    
    Esto debe hacerse siguiendo el proceso estándar para agregar nuevos nodos, es decir, generar un archivo de arranque y ejecutar el script initialize-tsm en los nodos trabajadores que proporcionan el archivo de arranque.
    
    Para obtener más información, consulte [Instalar y configurar nodos adicionales](https://help.tableau.com/v0.0/server/es-es/install_additional_nodes.htm).
4. Inicialice Tableau Server mediante la interfaz web de TSM o la interfaz de línea de comandos:
    
    `tsm initialize`
5. Espere a que Tableau Server se inicialice en todos los nodos.