---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3347ee4ca22a23224b8f470ab78ce6f7f21792aa3ed1ea27945265d896c69f1b
title: Instalar y configurar Tableau Server
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/server-linux/install_config_top.md
canonical_url: https://help.tableau.com/v0.0/server-linux/es-es/install_config_top.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 54c4b04a9e05923260002b9895e8e8fc844333b3cbca56ec51133ebec8272e96
description: Install and configure Tableau Server, including the initial node setup.
---
[Saltar al contenido principal](#main-content)

# Instalar y configurar Tableau Server

En los temas a los que se hace referencia al final de esta página se describen los pasos para instalar y configurar Tableau Server. Si va a instalar una implementación distribuida (clúster), siga los pasos descritos en este tema para instalar el nodo inicial y los adicionales. Consulte [Instalaciones distribuidas y de alta disponibilidad de Tableau Server](https://help.tableau.com/v0.0/server-linux/es-es/distrib_ha.htm).

Tras ejecutar la instalación, debe continuar la configuración activando una licencia, registrando Tableau Server y ajustando diferentes parámetros, incluida la autenticación.

## Otros métodos de instalación

Existen varios métodos alternativos que puede usar para instalar Tableau Server.

- Si quiere ver un procedimiento de inicio rápido para instalar Tableau Server en un entorno que no sea de producción, consulte [Instalación inicial](https://help.tableau.com/v0.0/server-linux/es-es/jumpstart.htm).
- Para obtener un procedimiento integral que describe cómo implementar una arquitectura de referencia de cuatro nodos lista para la empresa en un centro de datos en niveles, consulte la [Guía de implementación empresarial de Tableau Server](https://help.tableau.com/current/guides/enterprise-deployment/es-es/edg_intro.htm).
- Si está instalando Tableau Server en un entorno que no tiene acceso a Internet, consulte [Instalar Tableau Server en un entorno desconectado (aislado)](https://help.tableau.com/v0.0/server-linux/es-es/install_air_gapped.htm).
- También puede instalar Tableau Server en varias plataformas en la nube. Consulte [Tableau Server autohospedado en un servicio en la nube pública](https://help.tableau.com/v0.0/server-linux/es-es/ts_tableau_server_cloud_overview.htm).

## Validar su plan de implementación del servidor

Antes de comprometerse a instalar una implementación de Tableau Server nueva en su organización, asegúrese de evaluar detenidamente sus opciones. Para la mayoría de las organizaciones, Tableau Cloud proporcionará una solución de análisis más fiable, eficiente y rentable en comparación con un Tableau Server autohospedado. Para obtener más información sobre la viabilidad de Tableau Cloud para su organización, consulte esta entrada del blog, [¿Debo mover mis análisis a la nube?](https://www.tableau.com/es-es/blog/should-i-move-my-analytics-cloud)

¿Ya ejecuta Tableau Server y quiere migrar a Tableau Cloud? Consulte [Guía de migración manual de Tableau Cloud](https://help.tableau.com/current/guides/migration/es-es/emg_intro.htm).

## Antes de empezar

Para instalar Tableau Server, debe tener un equipo que cumpla con los requisitos de hardware. Obtendrá un mensaje informativo si su equipo cumple con los requisitos mínimos pero no satisface los requisitos mínimos recomendados. En este caso, el hardware del equipo puede realizar una instalación de prueba de Tableau, pero no es adecuado para un entorno de producción. Para obtener más información, consulte [Antes de instalar…](https://help.tableau.com/v0.0/server-linux/es-es/requ.htm).

## Pasos de instalación

Los pasos siguientes describen cómo instalar Tableau Server en un único equipo. Siga estos pasos para instalar Tableau Server en una implementación con un solo servidor. Siga estos pasos para instalar el nodo inicial en una implementación con múltiples nodos de Tableau Server. Siga los pasos de forma secuencial.

1. [Instalar e inicializar TSM](https://help.tableau.com/v0.0/server-linux/es-es/setup.htm)
2. [Activar y registrar Tableau Server](https://help.tableau.com/v0.0/server-linux/es-es/activate.htm)
3. [Configurar los ajustes de nodo iniciales](https://help.tableau.com/v0.0/server-linux/es-es/config_general.htm)
4. [Añadir una cuenta de administrador](https://help.tableau.com/v0.0/server-linux/es-es/startup.htm)
5. [Validar la instalación](https://help.tableau.com/v0.0/server-linux/es-es/validate_install_linux.htm)

## Otros artículos de esta sección