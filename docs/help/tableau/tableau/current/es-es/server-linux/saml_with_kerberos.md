---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: acb95c8daaefcd6f2072e89c7fa4fa13323f49fa79baf843a38d47b51bdf0b43
title: Utilizar el SSO SAML con la delegación de base de datos Kerberos
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/saml_with_kerberos.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/saml_with_kerberos.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cd4dce2a4185ab1ac091e02293d0570371a9fe6e65774deebc78e3687837ae35
description: Use SAML SSO with Kerberos database delegation on Tableau Server.
---
[Saltar al contenido principal](#main-content)

# Utilizar el SSO SAML con la delegación de base de datos Kerberos

En un entorno con Windows Active Directory (AD), puede habilitar el inicio de sesión único (SSO) de SAML para Tableau Server, junto con la delegación de base de datos de Kerberos. Esto otorga un acceso directo a los usuarios autorizados a Tableau Server, así como a los datos subyacentes definidos en sus fuentes de datos y libros de trabajo publicados.

## Descripción general del proceso

![Imagen conceptual de autenticación en Tableau Server a través de SAML y acceso a datos subyacentes a través de Kerberos](/tableau/current/es-es/server-linux/es-es/Img/saml-auth-kerb-db-delegation.png "Imagen conceptual de SAML funcionando con Kerberos")

En un escenario típico:

1. Uno de sus analistas de Tableau publica un dashboard en Tableau Server. Ese dashboard contiene una conexión a un clúster de Hadoop, por ejemplo, que está configurado para aceptar credenciales de Kerberos.
    
    A continuación, la persona que ha publicado el libro de trabajo envía un enlace a sus colegas para que lo revisen.
2. Cuando un colega hace clic en dicho enlace, Tableau Server autentica al usuario mediante el proceso de SSO de SAML. Después, consulta el esquema de autorización del usuario y, si está permitido, usa el keytab de Tableau Server para acceder a la base de datos subyacente en nombre del usuario. De este modo, se rellena el dashboard con los datos de Hadoop que el usuario tiene autorización para ver.

## Configurar Tableau Server para SAML con Kerberos

El uso de SAML con Kerberos funciona intrínsecamente cuando completa los procesos para habilitarlos por separado:

1. Configure Tableau Server para SAML como se describe en [Configurar SAML en todo el servidor](https://help.tableau.com/current/server-linux/es-es/config_saml.htm).
2. Configure Tableau Server y sus bases de datos subyacentes para aceptar credenciales de Kerberos, como se describe en [Habilitar la delegación de Kerberos](https://help.tableau.com/current/server-linux/es-es/kerberos_delegation.htm) y en artículos relacionados.