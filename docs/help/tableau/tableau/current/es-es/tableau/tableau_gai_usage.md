---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 620aff3d444a66054bb246f1c74b7629b21eca239eb8e60e7a49e04f6ac3f4db
title: Uso de IA en Tableau
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/tableau/tableau_gai_usage.md
canonical_url: https://help.tableau.com/current/tableau/es-es/tableau_gai_usage.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9a02aea11af7899916ff30ebc43c11de958ab9af8f60bf648ef0fd874214c85f
description: Explains how AI in Tableau uses Einstein credits, Audit Trail setup, and Data 360 consumption tracking.
products:
  - Tableau Cloud
---
[Saltar al contenido principal](#main-content)

# Uso de IA en Tableau

> [!WARNING]
> 
> A partir del 14 de octubre de 2025, Data Cloud pasará a llamarse Data 360. Durante esta transición, es posible que vea referencias a Data Cloud en nuestra aplicación y documentación. Si bien el nombre es nuevo, la funcionalidad y el contenido permanecen sin cambios.

**Nota**: A partir de octubre de 2025, IA en Tableau ya no consume créditos de Einstein Request por el uso de la IA. Otros servicios, como los servicios de Data 360, aún pueden consumir otros tipos de créditos. Para obtener más información, consulte [Preguntas frecuentes sobre actualizaciones de tarjetas de tasas de créditos de Einstein Request y Flex](https://help.salesforce.com/s/articleView?id=005197697&type=1) y [Consideraciones sobre las facturas de auditoría y comentarios](https://help.salesforce.com/s/articleView?id=ai.generative_ai_audit_feedback_usage_types.htm&type=5).

IA en Tableau funciona con IA generativa de Einstein. Para aprovechar al máximo la IA generativa en Tableau y obtener acceso a la Capa de confianza de Einstein, hay varios pasos que completará tanto en su organización de Salesforce como en su sitio de Tableau Cloud.

Durante la configuración de su organización de Salesforce, puede activar la recopilación y el almacenamiento de datos de Einstein (también conocido como Pista de auditoría) para almacenar sus datos de auditoría y comentarios de IA generativa de Einstein en Data 360. Esta funcionalidad opcional le permite realizar un seguimiento del uso de IA generativa en sus sitios de Tableau y en su organización de Salesforce. Si activa esta funcionalidad, consume créditos de Data 360. El tipo y la cantidad de créditos consumidos dependen de la licencia que haya adquirido su organización.

## Créditos de Data 360

El uso de las funcionalidades de IA en Tableau no consume directamente los créditos de Data 360. En cambio, estos créditos son consumidos por la capa de confianza de Einstein, sobre la que se construye IA en Tableau, a través de una función de datos de auditoría de IA generativa (también conocida como Pista de auditoría).

La pista de auditoría permite a sus equipos de seguridad de la información supervisar las funcionalidades de la Capa de confianza de Einstein, incluido el enmascaramiento de datos basado en patrones y la detección de toxicidad. Esta funcionalidad utiliza créditos de Data 360 (asignados durante la compra de IA en Tableau) para la ingesta, el almacenamiento y el procesamiento de datos de uso de IA.

La pista de auditoría ayuda a mantener la seguridad y precisión de las respuestas de IA generadas. Almacena el mensaje y la respuesta de cada llamada a la API de LLM junto con otros datos de auditoría durante un máximo de 30 días en su instancia de Salesforce Data 360. Para obtener más información sobre los tipos de datos recopilados por la auditoría y comentarios de IA generativa, consulte [Datos de comentarios y auditoría de IA generativa](https://help.salesforce.com/s/articleView?id=sf.generative_ai_feedback_about.htm&type=5) en la ayuda de Salesforce.

Los créditos de Servicios de datos se consumen cuando la pista de auditoría ingiere datos durante una llamada a la API de LLM. 1 llamada a la API de LLM ingiere 24 filas de datos de pista de auditoría en Data 360 y utiliza el tipo de uso de canalización de datos por lotes.

**Nota**: El consumo de créditos de Data 360 también proviene de un grupo de créditos asignados. Si genera un informe de datos de auditoría y comentarios de IA generativa de Einstein, por ejemplo, utiliza el tipo de uso Consultas de datos y consume créditos de Data 360. Si tiene otras funcionalidades de Salesforce Cloud que consumen créditos de Data 360, esto también puede afectar los créditos disponibles en su agrupación. Para obtener más información, consulte [Tipos de uso facturables de Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_data_usage_types.htm&type=5) y [Acceder a los informes y dashboards de datos de auditoría y comentarios de IA generativa de Einstein](https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback_install_report.htm&type=5) en la ayuda de Salesforce.

Para calcular el número de créditos de Data 360, consulte [Multiplicadores de Data Cloud](https://www.salesforce.com/data/rates/multipliers/). Para obtener más información sobre los tipos de uso de auditoría y comentarios, consulte [Consideraciones sobre la facturación de auditoría y comentarios](https://help.salesforce.com/s/articleView?id=ai.generative_ai_audit_feedback_usage_types.htm&type=5) en la ayuda de Salesforce.

También puede usar Tableau para consultar Data 360 y crear visualizaciones de sus datos de auditoría y comentarios de IA. Para obtener más información, consulte [Ver consumo de créditos](https://help.tableau.com/current/tableau/es-es/tableau_gai_usage_view.htm).

## Consideraciones sobre la facturación en IA en Tableau

**Nota**: Si está buscando detalles sobre el uso de IA en Tableau Next, consulte [Consideraciones sobre la facturación de Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_usage_types.htm&type=5) en el Centro de ayuda de Salesforce.

IA en Tableau utiliza los siguientes tipos de uso de consumo. Para ayudarlo a realizar un seguimiento de su uso, puede usar Digital Wallet, una herramienta gratuita de administración de cuentas en Salesforce Data 360 que ofrece datos de consumo casi en tiempo real para los productos habilitados.

Puede ver el número total de créditos de Data 360 consumidos, así como su saldo restante. También es posible que aún vea un saldo de solicitudes de Einstein en su Digital Wallet. Sin embargo, las solicitudes de Einstein ya no serán consumidas por las funcionalidades de IA en Tableau a partir de octubre de 2025.

Digital Wallet también ofrece paneles prediseñados que muestran la cantidad de usuarios, la cantidad de solicitudes y otros detalles. También puede conectarse a las tablas de Digital Wallet en Data 360 desde Tableau y crear visualizaciones para sus datos de consumo. Para obtener más información, consulte [Ver consumo de créditos](https://help.tableau.com/current/tableau/es-es/tableau_gai_usage_view.htm).

<table style="width: 100%;" class="table--plain"><colgroup><col><col><col><col></colgroup><tbody><tr><td><b>Tarjeta de Digital Wallet</b></td><td><b>Tipo de uso </b></td><td><b>Descripción del tipo de uso</b></td><td><b>Notas</b></td></tr><tr><td>Servicios de datos</td><td>Canalización de datos por lotes</td><td><p>El uso se calcula en función del número de filas de datos por lotes procesados por los flujos de datos de Data 360 en todos los conectores, con la excepción de los datos estructurados ingeridos a través de la canalización de datos interna.</p><p>Para obtener más información, consulte <a href="https://help.salesforce.com/s/articleView?id=ai.generative_ai_audit_feedback_usage_types.htm&amp;type=5" target="_blank">Consideraciones sobre la facturación de auditoría y comentarios</a> en la ayuda de Salesforce.</p></td><td><p>Los datos de auditoría y comentarios se introducen en los flujos de datos de Data 360, y el uso se basa en la cantidad de datos ingeridos.</p><p>En promedio, cada viaje de ida y vuelta al modelo de lenguaje grande (LLM) y viceversa da como resultado 24 registros que se ingieren en Data 360.</p><p>El volumen de datos ingeridos es el principal contribuyente al consumo de créditos entre los tres tipos de uso.</p></td></tr></tbody></table>

## Otros artículos de esta sección