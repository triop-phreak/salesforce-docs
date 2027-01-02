---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a0f398da7d079b49fc18de52fea9b57c252ec56deaa1d1d5a51387b9efa0a0f3
title: "Actualización de varios nodos: Ejecutar instalación"
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server/server-upgrade-baseline-multinode-setup.md
canonical_url: https://help.tableau.com/current/server/es-es/server-upgrade-baseline-multinode-setup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 67b16b77cb35fa149027f7513569c4cf3fe4b86a6cb6c617d3d2b86ae69d1c60
description: Run Setup on the initial node during a multi-node Tableau Server upgrade.
---
[Saltar al contenido principal](#main-content)

# Actualización de varios nodos: Ejecutar instalación

## Ejecutar la configuración

1. Inicie sesión en el nodo inicial con una cuenta que sea miembro del grupo de administradores locales.
    
    **Nota:** Si Tableau Server usa Active Directory/LDAP para la autenticación, debe ser una cuenta de dominio al iniciar sesión. El uso de una cuenta de administrador local provocará errores al ejecutar el script de actualización.
2. Vaya a la carpeta donde copió el programa de instalación de Tableau Server y ejecútelo. Esta operación instalará la nueva versión de Tableau Server en paralelo con la versión actual en ejecución.
3. El programa de instalación comprueba los recursos del sistema para confirmar que el equipo cumple los requisitos mínimos y las recomendaciones.
4. El programa de instalación muestra la ubicación de la versión actual e instalará la nueva en paralelo en la misma ubicación. No puede cambiar la ubicación de instalación.
5. Una vez finalizada la instalación del nodo inicial, la última página del programa de instalación le informa de que la actualización aún no ha concluido. Debe ejecutar un script de actualización para completar la actualización. Deje abierta la ventana de instalación en el nodo inicial y continúe con la instalación en el resto de los nodos en los clústeres.
    
    **Importante:** _Debe_ instalar la nueva versión en cada nodo antes de ejecutar el script de actualización. _No ejecute el script de actualización_ hasta haber instalado la nueva versión en todos los nodos del clúster.

Continuar con [Actualización de varios nodos: Ejecutar la instalación en cada nodo](https://help.tableau.com/current/server/es-es/server-upgrade-baseline-multinode-setup-add-nodes.htm).