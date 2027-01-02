---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e102609451a44a1d94102268813e1d4bab9977540fb7d10d53d3e5c7e840a453
title: Uso de Pregunte a los datos
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/server-linux/adminview_ask_data_usage.md
canonical_url: https://help.tableau.com/v0.0/server-linux/es-es/adminview_ask_data_usage.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b88a53a262aa30bed02584b16b2d244b0c2fd8996dcbd915ce5593c0a27d778e
description: Understand the retired Ask Data Usage pre-built dashboard that allowed admins to review Ask Data use for a site.
---
[Saltar al contenido principal](#main-content)

# Uso de Pregunte a los datos

**Cambios importantes para Pregunte a los datos y Métricas**

Las funcionalidades Pregunte a los datos y Métricas de Tableau se retiraron de Tableau Cloud en febrero de 2024 y de Tableau Server en la versión 2024.2. Con los avances en las tecnologías del lenguaje natural, estamos desarrollando una interfaz mejorada que hará que sea más fácil hacer preguntas sobre sus datos y estar al tanto de los cambios. Para obtener más información, consulte [Cómo Tableau AI y Tableau Pulse están reinventando la experiencia de los datos.](https://www.tableau.com/es-es/blog/tableau-pulse-and-tableau-gpt)

La vista Uso de Pregunte a los datos es un dashboard prediseñado que permite a los administradores de sitios o servidores ver y comprender los patrones de uso y el valor de Pregunte a los datos para un sitio. Los administradores pueden ver el crecimiento de la interacción con Pregunte a los datos y supervisar los resultados de la capacitación interna o las implementaciones. El dashboard resalta los principales usuarios de Pregunte a los datos, las fuentes de datos y propietarios de fuentes de datos, junto con métricas de valor de título.

![Un dashboard que ilustra el uso y la adopción de Pregunte a los datos, rastreando la cantidad de usuarios, consultas y fuentes de datos a lo largo del tiempo.](/tableau/next/es-es/server-linux/es-es/Img/adminview_ask_data_usage.png)

Para habilitar Pregunte a los datos, consulte [Habilitar o deshabilitar Pregunte a los datos para un sitio](https://help.tableau.com/v0.0/server-linux/es-es/ask_data_enable.htm).

## Explorar el dashboard

La vista Uso de Pregunte a los datos proporciona información sobre Pregunte a los datos en todo el sitio. Puede usar las siguientes métricas para comprender la participación de los usuarios y ayudar a impulsar la adopción de análisis de autoservicio en su organización.

![El uso de Pregunte a los datos se evidencia a través de 22 usuarios, 177 consultas y 930 fuentes de datos.](/tableau/next/es-es/server-linux/es-es/Img/adminview_ask_data_usage_top.png)

En la parte superior del dashboard, tres métricas principales proporcionan una visión general del uso de Pregunte a los datos en el sitio.

- Número de usuarios en Pregunte a los datos: muestra el número total de usuarios de Pregunte a los datos en el sitio.
- Número de consultas en Pregunte a los datos: muestra el número total de consultas de Pregunte a los datos emitidas en el sitio.
- Número de fuentes de datos utilizadas con Pregunte a los datos: muestra el número total de fuentes de datos utilizadas con Pregunte a los datos.

![Dos gráficos de líneas muestran el crecimiento de distintos usuarios y propietarios de fuentes de datos a lo largo del tiempo.](/tableau/next/es-es/server-linux/es-es/Img/adminview_ask_data_usage_middle.png)

En el centro del dashboard, dos gráficos de líneas muestran el uso de Pregunte a los datos a lo largo del tiempo.

- Usuarios distintos a lo largo del tiempo: muestra el número distinto de usuarios de Pregunte a los datos a lo largo del tiempo.
- Distintos propietarios de fuentes de datos a lo largo del tiempo: muestra el número distinto de propietarios de fuentes de datos a lo largo del tiempo.

![Tres gráficos de barras que muestran los principales usuarios de datos, fuentes de datos y propietarios de fuentes de datos.](/tableau/next/es-es/server-linux/es-es/Img/adminview_ask_data_usage_bottom.png)

En la parte inferior del dashboard, tres gráficos de barras enumeran los principales usuarios de Pregunte a los datos, fuentes de datos y propietarios de fuentes de datos.

- Principales usuarios de Pregunte a los datos: muestra los principales usuarios de Pregunte a los datos y el número total de consultas emitidas por cada usuario.
- Principales fuentes de datos de Pregunte a los datos: muestra las fuentes de datos principales de Pregunte a los datos y el número total de consultas emitidas para cada fuente de datos.
- Principales propietarios de fuentes de datos de Pregunte a los datos: muestra los principales propietarios de fuentes de datos de Pregunte a los datos y el número total de fuentes de datos propiedad de cada usuario.