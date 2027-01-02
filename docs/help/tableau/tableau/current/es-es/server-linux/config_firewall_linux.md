---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: dfc2c164b34f42e77f4ac374711824d1084ae8b2d0a58ba1da7b2b68f81cab5b
title: Configurar el firewall local
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/config_firewall_linux.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/config_firewall_linux.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d5d5b7aa00c388c0135ae98f9b8b9059747c55db6e4de9be2f811cdb06e409d0
description: Configure the local firewall on Linux computers running Tableau Server in single or multi-node setups.
---
[Saltar al contenido principal](#main-content)

# Configurar el firewall local

En este tema se explica cómo configurar el firewall en el equipo donde se ejecuta Tableau Server.

Deberá habilitarse un firewall local en el sistema operativo para proteger Tableau Server en las implementaciones de uno y varios nodos. En una instalación distribuida (de varios nodos) de Tableau Server, la comunicación entre los nodos no usa una comunicación segura. Por lo tanto, debe habilitar los firewalls en los equipos donde se hospede Tableau Server.

Le recomendamos que configure el firewall para que solo haya dos puertos accesibles al tráfico externo: el puerto `gateway` y el puerto `tabadmincontroller`. De forma predeterminada, son los puertos 80 y 8850 respectivamente. Además, si utiliza una implementación distribuida, tendrá que abrir el rango de puertos 27000-27009 de modo que las licencias se puedan comunicar entre nodos.

El puerto `gateway` se usa para la conexión HTTP con Tableau Server. Recomendamos usar SSL para el puerto `gateway`. Si va a usar SSL, el puerto debe ser `443`, ya que es el único que Tableau Server admite para SSL. Los procedimientos siguientes describen cómo configurar el firewall para el puerto `gateway`. Configure la puerta de enlace de Tableau Server ([Configurar los ajustes de nodo iniciales](https://help.tableau.com/current/server-linux/es-es/config_general.htm)) para que coincida con el puerto que defina aquí.

En los siguientes ejemplos se describe cómo configurar el firewall en implementaciones de uno y de varios nodos de Tableau Server que se ejecutan en distribuciones RHEL/CentOS. En los ejemplos se utiliza [Firewalld](http://www.firewalld.org/), que es el firewall predeterminado en CentOS.

## Configuración de un solo nodo

1. Abra un shell Bash y ejecute el siguiente comando de TSM para recuperar el número del puerto `tabadmincontroller`:
    
    `tsm topology list-ports`
    
    Anote el puerto `tabadmincontroller`. De forma predeterminada, es `8850`.
2. Inicie firewalld:
    
    `sudo systemctl start firewalld`.
3. Compruebe que la zona predeterminada es una zona de alta seguridad, como `public`. Si no es así, recomendamos cambiarla a una zona de alta seguridad.
    
    `sudo firewall-cmd --get-default-zone`.
    
    `sudo firewall-cmd --set-default-zone=public`.
4. Añada números para los puertos `gateway` y `tabadmincontroller`. En el ejemplo siguiente, hemos usado los puertos predeterminados (`80` y `8850`).
    
    `sudo firewall-cmd --permanent --add-port=80/tcp`
    
    `sudo firewall-cmd --permanent --add-port=8850/tcp`.
5. Vuelva a cargar el firewall y compruebe los ajustes.
    
    `sudo firewall-cmd --reload`.
    
    `sudo firewall-cmd --list-all`.

## Configuración de un clúster de varios nodos

Además de habilitar puertos, para configurar el firewall en un clúster de varios nodos es necesario realizar otros pasos con el fin de asegurar que los nodos se puedan comunicar entre sí.

### Antes de empezar

Necesitará la dirección IP de cada nodo del clúster. En este ejemplo se usa `<node1IP>` como marcador de posición para la dirección IP del nodo inicial, mientras que `<node2IP>` y `<node3IP>` tienen el mismo uso para las direcciones IP de dos nodos adicionales.

### Paso 1: configurar el nodo inicial

1. Abra un shell Bash y ejecute el siguiente comando de TSM para recuperar el número del puerto `tabadmincontroller`:
    
    `tsm topology list-ports`
    
    Anote el puerto `tabadmincontroller`. De forma predeterminada, es `8850`.
2. Ejecute los siguientes comandos para determinar el rango de números de puerto que TSM puede seleccionar de forma dinámica. Especificará este rango en una etapa posterior de este procedimiento. Anote el rango de puertos.
    
    `tsm configuration get -k ports.range.min`.
    
    `tsm configuration get -k ports.range.max`.
    
    Un rango típico va de `8000` a `9000`.
3. Inicie firewalld:
    
    `sudo systemctl start firewalld`.
4. Compruebe que la zona predeterminada es una zona de alta seguridad, como `public`. Si no es así, recomendamos cambiarla a una zona de alta seguridad.
    
    `firewall-cmd --get-default-zone`.
    
    `sudo firewall-cmd --set-default-zone=public`.
5. Añada números para los puertos `gateway` y `tabadmincontroller`. En el ejemplo siguiente, hemos usado los puertos predeterminados (`80` y `8850`). También debe añadir un rango de puertos (`27000-27010`) para permitir la comunicación de licencias entre los nodos.
    
    `sudo firewall-cmd --permanent --add-port=80/tcp`
    
    `sudo firewall-cmd --permanent --add-port=8850/tcp`.
    
    `sudo firewall-cmd --permanent --add-port=27000-27010/tcp`
6. Configure el firewall para permitir el tráfico procedente de los demás nodos del clúster. Para la opción de puertos, especifique el rango que anotó en el Paso 2. Ejecute el comando para cada uno de los otros nodos del clúster. Por ejemplo:
    
    `sudo firewall-cmd --permanent --add-rich-rule='rule family=ipv4 source address=<node2IP>/32 port port=8000-9000 protocol=tcp accept'`
    
    `sudo firewall-cmd --permanent --add-rich-rule='rule family=ipv4 source address=<node3IP>/32 port port=8000-9000 protocol=tcp accept'`
7. Vuelva a cargar el firewall y compruebe los ajustes.
    
    `sudo firewall-cmd --reload`.
    
    `firewall-cmd --list-all`.

### Paso 2: configurar nodos adicionales

Cada nodo del clúster debe poder comunicarse con el nodo inicial y con los demás nodos.

Ejecute este procedimiento en todos los nodos adicionales del clúster. En este ejemplo, el nodo de la dirección IP, `<node2IP>`, se comunica con el nodo inicial en `<node1IP>` y con un tercer nodo en `<node3IP>`.

1. Inicie firewalld:
    
    `sudo systemctl start firewalld`.
2. Compruebe que la zona predeterminada es una zona de alta seguridad, como `public`. Si no es así, recomendamos cambiarla a una zona de alta seguridad.
    
    `firewall-cmd --get-default-zone`.
    
    `sudo firewall-cmd --set-default-zone=public`.
3. Configure el firewall para permitir el acceso de `gateway` y `tabadmincontroller` desde los demás nodos del clúster. Por ejemplo:
    
    `sudo firewall-cmd --permanent --add-rich-rule='rule family=ipv4 source address=<node1IP>/32 port port=80 protocol=tcp accept'`
    
    `sudo firewall-cmd --permanent --add-rich-rule='rule family=ipv4 source address=<node1IP>/32 port port=8000-9000 protocol=tcp accept'`
    
    `sudo firewall-cmd --permanent --add-rich-rule='rule family=ipv4 source address=<node3IP>/32 port port=80 protocol=tcp accept'`
    
    `sudo firewall-cmd --permanent --add-rich-rule='rule family=ipv4 source address=<node3IP>/32 port port=8000-9000 protocol=tcp accept'`
    
    En este ejemplo, dado que el puerto `tabadmincontroller` (`8850`) está incluido en el rango de puertos, no se especifica de forma explícita en un comando.
4. Vuelva a cargar el firewall y compruebe los ajustes.
    
    `sudo firewall-cmd --reload`.
    
    `firewall-cmd --list-all`.