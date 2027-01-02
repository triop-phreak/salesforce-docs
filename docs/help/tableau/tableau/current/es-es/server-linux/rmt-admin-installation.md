---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bd5b6883389d5367a0cc27ab3100f8f4f0bf23dae155b17e67db762ad38cd203
title: Instalación de Resource Monitoring Tool
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/rmt-admin-installation.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/rmt-admin-installation.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f0ac9a43232338e3eccfe745648fc55204c5ebcf02defed2a7d28cc6824aeda8
description: Install the Tableau Resource Monitoring Tool RMT Server and Agent.
products:
  - Tableau Advanced Management
---
[Saltar al contenido principal](#main-content)

# Instalar Resource Monitoring Tool de Tableau

Resource Monitoring Tool de Tableau tiene dos componentes principales: servidor de RMT y agente.

Los requisitos previos de Resource Monitoring Tool y el servidor de RMT deben instalarse en hardware dedicado para garantizar que cuenten con los recursos necesarios y que no hay disputas con otros programas o software por los recursos de la máquina. No deben instalarse en su equipo del Tableau Server, excepto en casos excepcionales (por ejemplo, con fines de demostración limitados en entornos que no sean de producción).

Los agentes se instalan en todos los nodos de Tableau Server que desea supervisar.

El instalador encargado de la instalación de Resource Monitoring Tool se encuentra en el [sitio de descarga de Advanced Management](https://www.tableau.com/es-es/support/releases/server-management). Descargue todos los archivos que empiezan con **Tabrmt**.

En un esfuerzo por alinearnos con los valores de igualdad de nuestra empresa, hemos cambiado la terminología no inclusiva siempre que sea posible. Debido a que el cambio de términos en ciertos lugares puede causar un cambio radical, mantenemos la terminología existente. Por lo tanto, puede seguir viendo los términos en los comandos y opciones de la CLI, las carpetas de instalación y los archivos de configuración y otras instancias. Para obtener más información, consulte [Acerca de la ayuda de Tableau](https://help.tableau.com/current/tableau/es-es/about-tableau-help.htm).

## Historial de versiones de instalación

Esta sección menciona cambios significativos en el proceso de instalación. Use esta sección para comprender qué cambios se han realizado según su versión actual y la versión a la que está actualizando.

- A partir de la versión **2022.3**, tiene la opción de configurar el servicio de mensajería RabbitMQ y la base de datos PostgreSQL utilizada por Resource Monitoring Tool en una plataforma en la nube. Actualmente, se admiten AWS AMQ para RabbitMQ y Amazon RDS para la base de datos PostgreSQL. Con esta adición, puede optar por instalar el repositorio y el servicio de cola de mensajes con RMT Server en el mismo equipo o por separado en la plataforma de AWS.
- A partir de la versión **2020.4**, Resource Monitoring Tool se puede instalar en equipos Linux. Anteriormente, la instalación de Resource Monitoring Tool solo se admitía en equipos con Windows.

## Antes de instalar Resource Monitoring Tool

- Revise los siguientes requisitos e instrucciones:
    - [Requisitos de hardware mínimos y recomendaciones para Resource Monitoring Tool de Tableau](https://help.tableau.com/current/server-linux/es-es/rmt-min-hardware-req.htm)
    - [Lista de comprobación previa a la instalación - Resource Monitoring Tool de Tableau](https://help.tableau.com/current/server-linux/es-es/rmt-install-checklist.htm)
    - Se admite el siguiente sistema operativo:
        
        - AlmaLinux:
            
            Versión 2023.3.1 y posteriores: AlmaLinux 8.x, AlmaLinux 9.x
        - Amazon Linux:
            
            Versión 2023.3.1 y posteriores: Amazon Linux 2, Amazon Linux 2023
            
            Versión 2023.3.0 y anteriores: Amazon Linux 2
        - CentOS:
            
            Versión 2023.3.1 y posteriores: Stream 8.x, Stream 9.x
        - Oracle:
            
            Versión 2023.3.1 y posteriores: Oracle 8.x, Oracle 9.x
        - Red Hat Enterprise Linux (RHEL):
            
            Versión 2023.3.1 y posteriores: 9.x, 8.3+
            
            Versión 2023.3.0: 9.x, 8.3+
            
            Versión 2023.1.x y anteriores: 8.3+
        - Rocky Linux:
            
            Versión 2023.3.1 y posteriores: Rocky Linux 8.x, Rocky Linux 9.x
        - Ubuntu:
            
            Versión 2023.1.1 y posteriores: las versiones más recientes de Ubuntu 16.04 LTS, 18.04 LTS (no 17.04) y 20.04 LTS, 22.04
            
            Versión 2023.1: las versiones más recientes de Ubuntu 16.04 LTS, 18.04 LTS (no 17.04) y 20.04 LTS
            
            Versión 2022.3 y versiones anteriores: las versiones más recientes de Ubuntu 16.04 LTS y 18.04 LTS (no 17.04)
        
        **Notas adicionales sobre las distribuciones de Linux:**
        
        - Las distribuciones de Red Hat Enterprise Linux (RHEL), CentOS, y Amazon Linux se denominan colectivamente en esta documentación como RHEL-like.
        - No se admiten las versiones anteriores de CentOS y Ubuntu porque Tableau Server requiere systemd para la administración de procesos.
        - La versión del instalador con el sufijo de archivo, .deb, se instala en distribuciones Ubuntu.
            
            A partir de julio de 2022, las distribuciones de Debian ya no son compatibles. Para obtener más información, consulte [esta publicación de la Comunidad de Tableau](https://community.tableau.com/s/news/a0A4T0000011xDOUAY/debian-end-of-life).
        - Los núcleos personalizados no son compatibles.
- Asegúrese de que la instalación de Tableau Server que va a supervisar tenga licencia con Advanced Management. Debe tener una licencia válida de Advanced Management para usar Resource Monitoring Tool.
- Revise el tamaño de los registros de Tableau Server. Una vez instalado y configurado el agente, Resource Monitoring Tool procesa los datos históricos relevantes de los registros de Tableau Server antes de mostrarlos. Si hay una gran cantidad de datos de registro históricos, puede llevar un tiempo procesar la información, lo que a su vez puede provocar un retraso en el procesamiento de los eventos más recientes en el servidor.
    
    Si le preocupa el retraso y no le importa carecer de información histórica, puede hacer lo siguiente para limpiar los archivos existentes:
    
    - [Eliminar archivos innecesarios](https://help.tableau.com/current/server-linux/es-es/maintenance_cleanup.htm) y considere el uso de [Instantáneas de archivos de registro (Archivar registros)](https://help.tableau.com/current/server-linux/es-es/logs_archive.htm) antes de eliminar los archivos de registro.
    
    **Nota:** Datos de rendimiento como el uso de la CPU y el uso de la memoria no se recopilan utilizando datos de registro históricos y se recaban después de instalar y configurar el agente, de modo que la limpieza de los datos históricos no afecte a los datos de rendimiento.
- Habilite el usuario incorporado de solo lectura para el repositorio de Tableau Server. Este usuario se utiliza cuando se instala el agente Resource Monitoring Tool. **Esto es necesario a partir de la versión 2022.3.** Para obtener más información, consulte [Recopilar datos con el repositorio de Tableau Server](https://help.tableau.com/current/server-linux/es-es/perf_collect_server_repo.htm#enable-access-to-the-tableau-server-repository).
- Determine si desea configurar el repositorio y el servicio de cola de mensajes de forma externa a Resource Monitoring Tool.

### Arquitectura de instalación

Una vista de alto nivel de la configuración Resource Monitoring Tool. Este diagrama muestra dos clústeres de Tableau Server supervisados por el servidor de RMT.

![Diagrama que ilustra las relaciones entre un servidor principal y los clústeres de servidores de Tableau tanto para producción como para desarrollo/prueba.](/tableau/current/es-es/server-linux/es-es/Img/rmt-setup-architecture.png)

Una vista detallada de los componentes Resource Monitoring Tool instalados en el servidor de RMT y en el agente.

![Diagrama de nombres de servicios para un servidor principal y un agente.](/tableau/current/es-es/server-linux/es-es/Img/rmt-setup-architecture-details-linux.png)

## Descripción general de la instalación

El servidor de RMT se puede instalar en cualquiera de los sistemas operativos y no depende del sistema operativo en el que está instalado el agente. Esto significa que puede instalar el servidor de RMT y el agente en diferentes sistemas operativos.

Sin embargo, el agente se instala en los nodos del clúster de Tableau Server, por lo que la elección del sistema operativo para el agente depende de la instalación de Tableau Server.

Puede supervisar varios clústeres de Tableau Server con la misma Resource Monitoring Tool. Cada clúster de Tableau debe configurarse como un entorno independiente.

### Configuración externa

El repositorio y el servicio de cola de mensajes se pueden alojar de forma externa al servidor RMT en la plataforma de AWS. Para alojar el repositorio, use la instancia de AWS RDS y para la cola de mensajes use AWS AMQ. Para obtener más detalles sobre la configuración, instrucciones paso a paso y otros detalles, consulte:

- [Repositorio externo para Resource Monitoring Tool de Tableau](https://help.tableau.com/current/server-linux/es-es/rmt-external-repo.htm)
- [Servicio de cola de mensajes externos (RabbitMQ) para Resource Monitoring Tool de Tableau](https://help.tableau.com/current/server-linux/es-es/rmt-external-messagequeue.htm)

### Instalación en Linux

Puede instalar el servidor de RMT y el agente mediante la línea de comandos en sistemas operativos Linux.

Estos son los pasos para instalar Resource Monitoring Tool:

1. Instale el servidor de RMT [mediante la línea de comandos](https://help.tableau.com/current/server-linux/es-es/rmt-admin-master-install-cli.htm).
    
    Al iniciar el instalador de Resource Monitoring Tool, el programa de instalación instalará primero ciertos programas necesarios para ejecutar Resource Monitoring Tool. Entre estos programas están RabbitMQ, Erlang y una base de datos PostgreSQL dedicada. A continuación, comenzará la instalación del servidor de RMT.
2. Instale el agente mediante la [línea de comandos](https://help.tableau.com/current/server-linux/es-es/rmt-admin-agent-install-cli.htm).
    
    Instale el agente en cada uno de los nodos de Tableau Server. El agente envía información sobre el uso y rendimiento de Tableau Server al servidor de RMT para la generación de informes.

### HTTPS

Como práctica recomendada, debe utilizar HTTPS para proteger la información confidencial y las credenciales de usuario.

La configuración **Requerir HTTPS** en la configuración del servidor se utiliza para las comunicaciones entre los usuarios y el servidor de RMT. También se utiliza cuando se registra un agente. Las comunicaciones regulares del agente entre el agente y RMT para recopilar datos se realizan a través de Rabbit MQ.

Inicialmente, el servidor de RMT se instala con un certificado autofirmado y usará ese certificado para la comunicación HTTPS que incluye la comunicación durante el registro del agente. Puede usar su propio certificado para reemplazar el certificado autofirmado. Esto se puede hacer durante la instalación del servidor de RMT en la página Configuración del servidor o después de que se complete la instalación.

#### Requisitos y modo de certificado SSL

Resource Monitoring Tool admite los siguientes modos de uso de certificados SSL:

- **Predeterminado:** este modo utiliza el certificado autofirmado predeterminado proporcionado por el instalador.
- **Local:** este modo le permite especificar un certificado basado en archivos en la carpeta `/var/opt/tableau/tabrmt/master/config` .

Siga estas pautas y requisitos para su certificado:

- Debe tener un certificado HTTPS (como X.509) para los dominios adecuados. Esto depende de sus políticas de seguridad locales y requisitos de certificado. Por ejemplo, si Resource Monitoring Tool está usando un proxy de paso a través de CName o SSL, entonces es posible que deba usar un certificado SAN. Para varios subdominios, se admiten certificados comodín.
- Resource Monitoring Tool solo admite los formatos PKCS # 12 y PEM.
- El servidor web de Resource Monitoring Tool requiere un certificado y una clave privada y, opcionalmente, una cadena de confianza.
    
    La clave privada puede ser RSA o DSA.
    
    Estos se pueden proporcionar en un solo archivo o archivos agrupados.
    
    - Ejemplos de archivos únicos:
        - PKCS # 12: un solo archivo con las extensiones de archivo .pfx o .p12.
        - PEM: certificado codificado mediante PEM + clave privada (más CA intermedias opcionalmente que se encadenan a la CA raíz), en un solo archivo con la extensión .pem. Los elementos del archivo no tienen que estar en ningún orden específico.
    - Ejemplos de archivos agrupados:
        - Certificado codificado mediante PEM en un archivo .crt o .cer MÁS
        - Clave privada codificada mediante PEM en un archivo .key MÁS (opcionalmente)
        - Autoridad de certificación codificada mediante PEM en uno o más archivos .ca

### Ubicaciones predeterminadas de archivos y directorios:

#### Servidor de RMT:

- Directorio de instalación: `/opt/tableau/tabrmt/master`
- Archivo de configuración: `/var/opt/tableau/tabrmt/master/config.json`
- Registros: `/var/opt/tableau/tabrmt/master/logs`

#### Agente:

- Directorio de instalación: `/opt/tableau/tabrmt/agent`
- Bootstrap: `/var/opt/tableau/tabrmt/agent/bootstrap`
- Registros: `/var/opt/tableau/tabrmt/agent/logs`

## ¿Quién puede hacer esto?

Para instalar Resource Monitoring Tool, debe tener todo lo siguiente:

- Cuenta de usuario con acceso sudo completo.
- Rol en el sitio Administrador de Tableau Server.
- Cuenta de administrador en Resource Monitoring Tool.

## Paso siguiente

Instalar el servidor de RMT:

- [Usar interfaz web](https://help.tableau.com/current/server-linux/es-es/rmt-admin-master-install.htm)
- [Usar línea de comandos](https://help.tableau.com/current/server-linux/es-es/rmt-admin-master-install-cli.htm)

## Otros artículos de esta sección