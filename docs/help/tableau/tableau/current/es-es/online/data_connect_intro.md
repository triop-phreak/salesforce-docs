---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7f0390cc55a0cd6fe16f811b5cf595849eecb3dbfb3f1035d10384fe1b9f6dbb
title: Data Connect para datos de redes privadas
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/data_connect_intro.md
canonical_url: https://help.tableau.com/current/online/es-es/data_connect_intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fedb1775bcc0a929df7f786d051e22d8edb103501bd806afd15b96310c98c96f
description: Introduction to Data Connect for accessing private-network data, now being retired.
products:
  - Tableau Cloud
---
[Saltar al contenido principal](#main-content)

# Data Connect para datos de redes privadas

A partir de septiembre de 2025, Tableau Data Connect ya no está disponible para nuevas implementaciones. Recomendamos que los clientes existentes migren su implementación de Data Connect a [Conexión privada](https://help.tableau.com/current/online/es-es/private_connect_migrate_from_bridge.htm) o [Tableau Bridge](https://help.tableau.com/current/online/es-es/data_fresh_sync_section.htm). Data Connect se retirará en el futuro.

Data Connect es un servicio de suscripción paga disponible para clientes de Tableau Cloud Enterprise y Tableau. Después de comprar Data Connect, el administrador del sitio podrá configurar el servicio en la página de configuración de Tableau Cloud.

Tableau Bridge proporciona una forma de acceder a datos de redes privadas que se encuentran protegidos por un firewall corporativo o bloqueados en una nube privada virtual. Una vez establecida una conexión con Tableau Cloud, Bridge consulta los datos locales a medida que llegan las solicitudes y envía los resultados privados a Tableau Cloud.

Al igual que Tableau Bridge, Data Connect permite acceder a los datos de redes privadas, pero ofrece una solución optimizada, supervisada y administrada de forma remota para conectarse a los datos locales.

![Varios componentes del entorno de Data Connect y la responsabilidad de administrar esos componentes.](/tableau/current/es-es/online/es-es/Img/data_connect-security_656x447.png)

Data Connect opera como un modelo de responsabilidad compartida. En este modelo, usted proporciona los recursos de computación, que se componen de un clúster de Kubernetes para Data Connect alojado en su entorno, y Tableau se encarga de administrar el clúster. Tableau reduce la sobrecarga administrativa al administrar, supervisar y mantener de forma remota el clúster de Kubernetes. Gracias a la capacidad de realizar acciones correctivas para ofrecer una disponibilidad continua, Tableau elimina la necesidad de supervisar el tráfico y el estado de la conexión. Además, para reducir la latencia y la congestión de la red, Data Connect le permite seleccionar el centro de datos y las ubicaciones y entornos de borde que más se adaptan a sus requisitos de rendimiento.

## Otros artículos de esta sección