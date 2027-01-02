---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0267491bdc476a0403fedc977ee50a3c366c5ea0c1fbd9486b74e259eff95892
title: Cuándo añadir nodos y reconfigurar
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/distrib_when.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/distrib_when.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c9aa864fae925da11c9226c08e54ad21c284ac03c22c7e32706323d9c09edc8d
description: Guidelines for when to add nodes or reconfigure Tableau Server as needs grow.
---
[Saltar al contenido principal](#main-content)

# Cuándo añadir nodos y reconfigurar

Tableau Server se puede ampliar y reducir a medida que sus necesidades y requisitos evolucionan. Estas pautas le servirán para saber si es el momento de añadir más nodos al sistema, de volver a configurar el servidor o ambas opciones:

- **Más de 100 usuarios simultáneos**: Si la implementación es para un uso intenso de los usuarios (>100 visores simultáneos), es importante contar con suficientes procesos VizQL, pero no tantos como para exceder la capacidad de hardware para manipularlos. Además, la habilitación de la [cuenta Usuario invitado](https://help.tableau.com/current/server-linux/es-es/maintenance_set.htm) de Tableau Server puede aumentar el número de visores simultáneos potenciales más allá de la lista de usuarios que cree que puede tener. La vista administrativa puede ayudarle a evaluar esto. Para obtener más información, consulte [Acciones de un usuario concreto](https://help.tableau.com/current/server-linux/es-es/adminview_user.htm).
- **Uso intensivo de extracciones** y **actualizaciones de extracciones frecuentes**: las extracciones pueden consumir gran cantidad de memoria y recursos de CPU. No existe una sola medida que califique a un sitio como uso intenso de extractos. Tener unos cuantos extractos extremadamente grandes podría poner al sitio en esta categoría, del mismo modo que lo haría tener muchos extractos pequeños. Los sitios en los que se actualizan frecuentemente los extractos (por ejemplo, varias veces al día) a menudo se ven beneficiados con un mayor énfasis en el proceso en segundo plano, lo que gestiona las tareas de actualización. Utilice la vista administrativa [Tareas de fondo para extracciones](https://help.tableau.com/current/server-linux/es-es/adminview_backgrnd.htm) para ver la tasa de actualización actual. Los sitios con uso intenso de extracciones se benefician al aislar el proceso del procesador en segundo plano en su propia máquina. Para obtener más información, consulte la configuración de dos nodos en el tema [Configuraciones básicas recomendadas](https://help.tableau.com/current/server-linux/es-es/server_baseline_config.htm#two-node).
- **Entornos con alta carga de consultas**: si aprecia un rendimiento lento en las consultas de los libros de trabajo que usan extracciones, los nodos aislados que administran las consultas en las extracciones de procesos de VizQL pueden mejorar y estabilizar el rendimiento. Para obtener más información, consulte [Optimizar para entornos con gran volumen de consultas de extracción](https://help.tableau.com/current/server-linux/es-es/perf_tuning_long_queries_for_extracts.htm).
- **Potencial de tiempos de inactividad**: Si el sistema de servidor se considera esencial y requiere un alto nivel de disponibilidad, puede configurarlo para que exista una redundancia para los procesos de servidor que manejan los extractos, el repositorio y la puerta de enlace.