---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 66344a685ccfca1f18b0db7b1eaaac151fc07f46fb26feeb79564a618e1745f6
title: Recursos para desarrolladores
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/dev_resources.md
canonical_url: https://help.tableau.com/current/online/es-es/dev_resources.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 442cfaf0ed7b09b77e439e153e1452b630d396158fd2c6a06dfc98dbd95860af
description: Overview of developer resources like the JavaScript API, REST API, and Developer Portal.
---
[Saltar al contenido principal](#main-content)

# Recursos para desarrolladores

En el [Portal para desarrolladores de Tableau](https://www.tableau.com/es-es/developer) encontrará todo lo relacionado con la ampliación y automatización de Tableau. Desde aquí puede acceder a lo siguiente:

- **JavaScript API**: integre las vistas de Tableau en sus propias aplicaciones web.
- **API de REST de Tableau Cloud Manager**: administre y configure de forma centralizada varios sitios de Tableau Cloud y sus usuarios en el inquilino.
- **API de REST de Tableau**: administre el aprovisionamiento, los permisos y la publicación en Tableau Server o Tableau Cloud a través de HTTP. La REST API permite acceder fácilmente a funciones de fuentes de datos, proyectos, libros de trabajo, usuarios de sitio y sitios. Puede usar este acceso para crear aplicaciones personalizadas o para crear scripts de interacción con recursos del servidor.
- **SDK de Tableau**: use C, C++, Java o Python para crear extractos a partir de cualquier dato y luego publicarlos.
- **API de metadatos de Tableau**: gracias a GraphQL, puede descubrir y consultar el contenido de Tableau y los recursos y metadatos externos relacionados.
- **Conector de datos web**: cree una conexión de Tableau en JavaScript a casi cualquier dato que sea accesible a través de HTTP. Pueden ser servicios web internos, datos JSON, datos XML, REST API y muchas otras fuentes.
- Conector ODBC: cree una conexión usando ODBC (conectividad abierta de bases de datos), que es un protocolo de acceso a datos compatible con una gran variedad de fuentes de datos. En Tableau Desktop, puede conectarse a cualquier fuente compatible con ODBC usando el conector ODBC integrado.

Además de estos recursos, puede consultar ejemplos y toda la información relacionada, así como colaborar con la comunidad de desarrolladores de Tableau.

### **Notas para los usuarios de Tableau Cloud**

- Cuando se hacen llamadas de REST API a Tableau Cloud, hay que usar la URL de la instancia en la que existe el sitio. Por ejemplo, https://10ay.online.tableau.com/
    
    Para obtener información, consulte **Especificar recursos en Tableau Cloud**, en [Usar URI para especificar recursos](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_concepts_fundamentals.htm#using_uris_for_resources).
- No todos los métodos proporcionados en la REST API de Tableau se pueden aplicar a Tableau Cloud. Para obtener información, consulte la lista de API por categoría en la [Referencia de API](https://help.tableau.com/current/api/rest_api/en-us/help.htm#REST/rest_api_ref.htm).

[Ir a la comunidad para desarrolladores](https://community.tableau.com/s/topic/0TO4T000000QF8eWAG/developers)