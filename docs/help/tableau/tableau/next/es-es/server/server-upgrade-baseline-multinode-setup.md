---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d2bdba666f296cc795001175927f9b18fe379a2f8539dfda50734546df7df5b8
title: "Actualización de varios nodos: Ejecutar instalación"
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/server/server-upgrade-baseline-multinode-setup.md
canonical_url: https://help.tableau.com/v0.0/server/es-es/server-upgrade-baseline-multinode-setup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d40ac4f2e627942a84cac2c9477095bab3448d25005401d6c0a92b42bb9b01d0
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

Continuar con [Actualización de varios nodos: Ejecutar la instalación en cada nodo](https://help.tableau.com/v0.0/server/es-es/server-upgrade-baseline-multinode-setup-add-nodes.htm).