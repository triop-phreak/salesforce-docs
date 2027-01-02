---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: baaf93489c5e2b038fb67e699e0eeae4c2968b4be73084c08a6b4342b131ef13
title: DNS para conexión privada entrante
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/private_connect_inbound_dns.md
canonical_url: https://help.tableau.com/current/online/es-es/private_connect_inbound_dns.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 75d7d8b36baf799206182a3297271683a6b527418424005b283bea29ec9f36a3
description: En este tema se explica cómo configurar el DNS para la conexión privada entrante
products:
  - Tableau Cloud
---
[Saltar al contenido principal](#main-content)

# DNS para conexión privada entrante

En este tema se explica cómo configurar el DNS para la conexión privada entrante. Configure primero la conexión y los grupos de seguridad. Para obtener más información, consulte los pasos 1, 2 y 3 en [Configurar la conexión privada entrante](https://help.tableau.com/current/online/es-es/private_connect_inbound_setup.htm).

## Paso 4: Crear zonas DNS alojadas privadas

Una zona DNS alojada privada en su VPC garantiza que su tráfico de Tableau Cloud se dirija a través del punto de enlace de la VPC en lugar de la Internet pública. Para obtener más información, consulte Trabajar con zonas hospedadas privadas y Crear una zona hospedada privada en la documentación de AWS.

Crear zonas alojadas privadas para:

1. `cloudmanager.tableau.com`
2. `{pod_name}.online.tableau.com`  
    `{pod_name}` es el nombre del pod de Tableau Cloud que registró durante [Configurar los requisitos previos de la conexión privada entrante](https://help.tableau.com/current/online/es-es/private_connect_inbound_setup.htm#prerequisites).
3. `bridge-{pod_name}.online.tableau.com`  
    `{pod_name}` es el nombre del pod de Tableau Cloud que registró durante [Configurar los requisitos previos de la conexión privada entrante](https://help.tableau.com/current/online/es-es/private_connect_inbound_setup.htm#prerequisites).
4. `sso.online.tableau.com`

Al crear cada zona:

- Para Nombre de dominio, escriba la zona hospedada privada (dominio) que está creando. (Ejemplo de zona n.º 2: `10ay.online.tableau.com`)
- Para Tipo, seleccione Zona alojada privada.
- En el ID de VPC, seleccione la VPC que desea asociar con la zona hospedada.

## Paso 5: Crear registros DNS en las zonas privadas

Agregue registros DNS que apunten a los nombres de host de Tableau Cloud al punto de conexión de la VPC. Para obtener más información, consulte [Creación de registros mediante la consola de Amazon Route 53](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resource-record-sets-creating.html) en la documentación de AWS.

#### Registros DNS comunes a las 4 zonas

Cree los siguientes registros DNS en cada uno de las zonas alojadas privadas de [Paso 4](#step-four):

- _(Deje el nombre del registro en blanco)_
- Tipo de registro: A
- Habilite el botón Alias.
- Enrutar el tráfico a: Seleccione Alias para el punto de enlace de la VPC.
- Seleccione la región del punto de conexión de la VPC.
- Busque y seleccione el extremo de VPC Nombre de DNS que registró al final de [Configurar la conexión privada entrante, paso 1](https://help.tableau.com/current/online/es-es/private_connect_inbound_setup.htm#step-one).
- Directiva de enrutamiento: Seleccione Enrutamiento simple.
- Evaluar el estado del objetivo: Dejar como Sí.
- Seleccione Crear registros.

Repita el proceso para **cada una** de las zonas alojadas privadas restantes desde el [Paso 4](#step-four).

#### Registro DNS adicional para cloudmanager.tableau.com

Cree un registro DNS adicional en la zona `cloudmanager.tableau.com`:

- Nombre del registro: `*`  
    El asterisco es un comodín que coincidirá con cualquier host en el dominio `cloudmanager.tableau.com`.
- Tipo de registro: A
- Habilite el botón Alias.
- Enrutar el tráfico a: Seleccione Alias para el punto de enlace de la VPC.
- Seleccione la región del punto de conexión de la VPC.
- Busque y seleccione el extremo de VPC Nombre de DNS que registró al final de [Configurar la conexión privada entrante, paso 1](https://help.tableau.com/current/online/es-es/private_connect_inbound_setup.htm#step-one).
- Directiva de enrutamiento: Seleccione Enrutamiento simple.
- Evaluar el estado del objetivo: Dejar como Sí.
- Seleccione Crear registros.

Una vez que los registros DNS hayan tenido la oportunidad de propagarse, pruebe su conectividad iniciando sesión en Tableau Cloud desde un host dentro de su VPC.

## Consideraciones sobre el DNS

- La conexión privada entrante no conmutará por error si utiliza una región de recuperación ante desastres con su pod de Tableau Cloud.
- Para los hosts dentro de la VPC, las zonas alojadas privadas tienen prioridad sobre las zonas públicas con el mismo nombre. Solo se resolverán los registros de la zona hospedada privada.
- Si los usuarios de la VPC necesitan acceder a sitios de Tableau Cloud en otros pods a través del nombre de host público, planifique una estrategia de DNS alternativa antes de crear la zona hospedada privada. Si necesita ayuda para elegir un enfoque, póngase en contacto con su equipo de cuentas.