---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b4cf4e93e073d49f92c89f561bcb7bbc977eea0b78fc8f2735e45e7ded92eb2e
title: Sistema de administración de claves de Tableau Server
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/security_kms.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/security_kms.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8ef45fd1b787ff94878684013a9e87ca164c0bf5d33c9c7bc2a6d1a734cb4b2d
description: Understand Key Management System (KMS) options for encryption at rest.
---
[Saltar al contenido principal](#main-content)

# Sistema de administración de claves de Tableau Server

Tableau Server tiene tres opciones del sistema de administración de claves (KMS) que le permiten habilitar el cifrado en reposo. Una es una opción local que está disponible con todas las instalaciones de Tableau Server. Dos opciones adicionales requieren capacidades de Advanced Management, pero le permiten usar un KMS diferente.

**Importante:** A partir del 16 de septiembre de 2024, Advanced Management ya no está disponible como opción complementaria independiente. Las capacidades de Advanced Management solo están disponibles si compró previamente Advanced Managemet o si compra ciertas ediciones con licencia: Tableau Enterprise, Tableau Cloud+, o Tableau+ Bundle (disponible para Tableau Cloud), o Tableau Enterprise o Tableau Server+ (disponible para Tableau Server).

A partir de la versión 2019.3, Tableau Server añadió estas opciones de KMS: 

- Un KMS local que está disponible con todas las instalaciones. Esto se describe a continuación.
- Un KMS basado en AWS incluido como parte de Advanced Management. Para obtener más información, consulte [Sistema de administración de claves de AWS](https://help.tableau.com/current/server-linux/es-es/security_kms_aws.htm).

A partir de la versión 2021.1, Tableau Server agregó otra opción de KMS: 

- Un KMS basado en Azure que viene como parte de Advanced Management. Para obtener más información, consulte [Azure Key Vault](https://help.tableau.com/current/server-linux/es-es/security_kms_azure.htm).

## KMS local de Tableau Server

El KMS local de Tableau Server utiliza la capacidad de almacenamiento de secretos descrita en [Administrar secretos del servidor](https://help.tableau.com/current/server-linux/es-es/security_secret_storage.htm) para cifrar y almacenar la clave maestra de extracción. En esta situación, el almacén de claves de Java sirve como raíz de la jerarquía de claves. El almacén de claves de Java se instala con Tableau Server. El acceso a la clave maestra lo administra el sistema operativo mediante mecanismos de autorización del sistema de archivos nativo. En la configuración predeterminada se utiliza el KMS local de Tableau Server para las extracciones cifradas. Aquí se ilustra la jerarquía de claves para el KMS local y las extracciones cifradas:

![Un diagrama que ilustra el proceso de cifrado de datos con múltiples claves de cifrado.](/tableau/current/es-es/server-linux/es-es/Img/security_kms_local_key_hierarchy.png)

## Solución de problemas de configuración

### Error de configuración multinodo

En una configuración multinodo para AWS KMS `tsm security kms status`, el comando puede comunicar un estado correcto (OK) aunque otro nodo en el clúster esté mal configurado. La comprobación de estado de KMS solo informa sobre el nodo en el que se ejecuta el proceso del controlador de administración de Tableau Server, no sobre los demás nodos del clúster. De forma predeterminada, el proceso del controlador de administración de Tableau Server se ejecuta en el nodo inicial del clúster.

Por lo tanto, si otro nodo está mal configurado de tal manera que Tableau Server no pueda acceder al AWS CMK, esos nodos pueden comunicar estados de Error en varios servicios (que no se podrán iniciar).

Si algunos servicios no logran iniciarse después de configurar KMS en el modo AWS, ejecute el siguiente comando para volver al modo local: `tsm security kms set-mode local`.

## Regenerar RMK y MEK en Tableau Server

Para regenerar la clave maestra raíz y las claves maestras de cifrado en Tableau Server, ejecute el comando `[tsm security regenerate-internal-tokens](https://help.tableau.com/current/server-linux/es-es/cli_security_tsm.htm#regenerate-tokens)`.

## Otros artículos de esta sección