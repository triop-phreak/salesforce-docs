---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 299b52ff3894c804addf3f25df0147a6583654d2e77f4798b5391c5243592011
title: Instalar Tableau Server en Microsoft Azure
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server/ts_azure_welcome.md
canonical_url: https://help.tableau.com/current/server/es-es/ts_azure_welcome.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5a57127ac6fa41caee532dd83410b029acc6d682bfe87765d832bc9178171305
description: Se siguen admitiendo implementaciones en nubes públicas, pero el contenido para implementaciones de nubes públicas de terceros ya no se actualiza
---
[Saltar al contenido principal](#main-content)

# Instalar Tableau Server en Microsoft Azure

## Este es contenido archivado

Se siguen admitiendo implementaciones en nubes públicas, pero el contenido para implementaciones de nubes públicas de terceros ya no se actualiza.

Para obtener el contenido de implementación más reciente de Tableau Server, consulte la sección [Implementación](https://help.tableau.com/current/server/es-es/install.htm) de la ayuda de Tableau Server.

Para aquellos clientes que tengan acceso, recomendamos Tableau Cloud. Para obtener más detalles, consulte:

- [Guía de migración manual de Tableau Cloud](https://help.tableau.com/current/guides/migration/es-es/emg_intro.htm)
- [Prueba de Tableau Cloud para administradores](https://help.tableau.com/current/server-linux/es-es/install.htm)
- [Tableau Cloud: Primeros pasos para administradores](https://www.tableau.com/es-es/learn/get-started/online-admin)

## Introducción

Al instalar Tableau Server en una máquina virtual de Microsoft Azure, sigue disponiendo de las funcionalidades avanzadas de Tableau Server en un entorno local. Ejecutar Tableau Server en una máquina virtual de Microsoft Azure es una elección excelente si quiere la flexibilidad de la ampliación vertical y horizontal sin tener que comprar y mantener una costosa flota de servidores. Por ejemplo, puede configurar Tableau Server para que cuente con una alta disponibilidad e integrarlo con todas las aplicaciones empresariales comunes (como Active Directory) que utilizan muchas organizaciones.

¿Busca Tableau Server en Linux? Consulte [Instalar Tableau Server en Microsoft Azure](https://help.tableau.com/current/server-linux/es-es/ts_azure_welcome.htm "Abre el tema en una nueva pestaña del navegador").

Tableau Server puede sacar provecho de muchas funcionalidades nativas de Azure:

- [Azure SQL Database](https://docs.microsoft.com/es-es/azure/sql-database/): base de datos relacional como servicio que usa el motor de Microsoft SQL Server.
- [Azure Synapse Analytics](https://docs.microsoft.com/es-es/azure/sql-data-warehouse/) (anteriormente conocido como Azure SQL Data Warehouse): Sistema de base de datos distribuido basado en la nube de procesamiento paralelo masivo (MPP).
- [Apache Spark en Azure HDInsight](https://docs.microsoft.com/es-es/azure/hdinsight/hdinsight-apache-spark-overview): plataforma de procesamiento paralelo de código abierto para aplicaciones de análisis de macrodatos.
- [Azure Active Directory](https://docs.microsoft.com/es-es/azure/active-directory/): servicio de administración de identidades y directorios basado en la nube.

Además, puede almacenar los datos que utiliza con Tableau Server empleando cualquiera de las siguientes funciones de Microsoft. Tableau proporciona [conectores](https://help.tableau.com/current/pro/desktop/es-es/help.htm#exampleconnections_overview.htm) de datos nativos que le permiten conectarse a datos en las siguientes fuentes de datos de Microsoft:

- [Azure Synapse Analytics](https://help.tableau.com/current/pro/desktop/es-es/examples_azure_sql_dw.htm): Almacén de datos en la nube para empresas.
- [Microsoft Access](https://help.tableau.com/current/pro/desktop/es-es/examples_access.htm): sistema de administración de bases de datos relacionales incluido en Microsoft Office.
- [Microsoft Analysis Services](https://help.tableau.com/current/pro/desktop/es-es/examples_msas.htm): herramienta de procesamiento analítico y transaccional en línea (OLAP) y minería de datos en Microsoft SQL Server.
- [Microsoft Excel](https://help.tableau.com/current/pro/desktop/es-es/examples_excel.htm): hoja de cálculo incluida en Microsoft Office.
- [Microsoft PowerPivot](https://help.tableau.com/current/pro/desktop/es-es/examples_powerpivot.htm): complemento de Microsoft Excel que le permite importar datos de múltiples fuentes de datos en un solo libro de trabajo y crear PivotTables y PivotCharts, así como analizar los datos.
- [Microsoft SQL Server](https://help.tableau.com/current/pro/desktop/es-es/examples_sqlserver.htm): sistema de administración de bases de datos relacionales que usa el lenguaje de consulta estructurado (SQL).

## Otros artículos de esta sección