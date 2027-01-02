---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bb2808c9ebac747773dd314ea9618bad29e9ea0e7380053f1bb61ff7d7aa2b5a
title: Claves de cifrado administradas por el cliente
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/to_customer_managed_encryption_keys.md
canonical_url: https://help.tableau.com/current/online/es-es/to_customer_managed_encryption_keys.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f3639b603884abeb4344226d1e7f464465e6573365a80a11c808ab15b037a231
description: Encrypt site data extracts with customer-managed encryption keys.
products:
  - Tableau Cloud
  - Tableau Advanced Management
---
[Saltar al contenido principal](#main-content)

# Claves de cifrado administradas por el cliente

Las claves de cifrado administradas por el cliente le brindan un nivel adicional de seguridad al permitirle encriptar los extractos de datos de su sitio con una clave específica del sitio administrada por el cliente. La instancia del sistema de administración de claves (KMS) de Salesforce almacena la clave de cifrado predeterminada específica del sitio para cualquier persona que habilite el cifrado en un sitio.

Para utilizar un sistema de administración de claves externo en lugar del de Salesforce, consulte [Utilizar un KMS externo para las claves de cifrado de extracciones](https://help.tableau.com/current/online/es-es/to_external_kms_extracts.htm).

## Proceso de cifrado

El proceso de cifrado sigue una jerarquía de claves. Primero, Tableau Cloud cifra una extracción. Después, Tableau Cloud KMS comprueba sus cachés de claves en busca de una clave de datos adecuada. Si no se encuentra una clave, la API GenerateDataKey del KMS genera una mediante el permiso otorgado por la directiva de claves asociada con la clave. KMS utiliza la CMK para generar una clave de datos y devuelve una copia de texto sin formato y una copia cifrada a Tableau Cloud. Tableau Cloud utiliza la copia de texto sin formato de la clave de datos para cifrar los datos y almacena la copia cifrada de la clave junto con los datos cifrados.

## Habilitar el cifrado

Después de habilitar el cifrado, Tableau Cloud creará un trabajo para cada extracción en su sitio para cifrarla. Estos trabajos son los de menor prioridad. Cualquier trabajo de extracción establecido previamente se ejecuta antes que el trabajo de extracción cifrado. Cuando hay recursos adicionales, estos trabajos ejecutan el cifrado en todas las extracciones sin necesidad de actualizarlas.

##### Para habilitar el cifrado, complete los siguientes pasos.

1. Inicie sesión en su sitio de Tableau Cloud.
2. Seleccione Configuración en el panel de navegación izquierdo
3. Seleccione la pestaña Seguridad.
4. En la sección Cifrado de extracciones, seleccione Cifrar extracciones.
5. Seleccione Usar el KMS de Salesforce.
6. Lea la advertencia sobre habilitar el cifrado y, a continuación, seleccione **Habilitar cifrado**.

**Nota:** Una vez que habilita el cifrado, no puede deshabilitarlo. Si en algún momento ya no tiene Tableau+, Tableau Enterprise o Advanced Management, trabajar con sus extracciones cifradas seguirá funcionando, pero no podrá administrar claves.

## Generar y rotar una clave

Puede rotar una clave en el horario de su empresa para mejorar la seguridad. La rotación de una clave crea una clave basada en la clave original.

**Nota:** Si hay una frecuencia de actualización larga o si la extracción no se actualiza, la extracción se cifra con la última clave activa en lugar de con la nueva clave.

##### Para rotar una clave, complete los siguientes pasos.

1. Seleccione la pestaña **Seguridad**.
2. En **Cifrado de extracciones**, seleccione **Generar clave**.

## Deshabilitar el cifrado

Una vez que habilita el cifrado, no puede deshabilitarlo. Si en algún momento ya no tiene Tableau+, Tableau Enterprise o Advanced Management, trabajar con sus extracciones cifradas seguirá funcionando, pero no podrá administrar claves.

## Eliminar una clave (extracciones de datos no recuperables)

> [!IMPORTANT]
> 
> **Advertencia:** Si elimina una clave, no hay forma de recuperar el acceso a las extracciones de datos.

Elimine la clave solo si hay un grave incidente de seguridad. No puede acceder a sus extracciones de datos después de haber eliminado la clave. Las extracciones de datos vinculadas a la clave eliminada no están disponibles de forma permanente.

##### Para eliminar una clave, complete los siguientes pasos.

1. Seleccione la pestaña **Seguridad**.
2. En **Cifrado** **de extracciones**, en **Acciones**, seleccione **Eliminar clave...**
3. En el campo de texto, indique **Eliminar clave**.
    
    > [!IMPORTANT]
    > 
    > **Advertencia:** No puede acceder a sus extracciones de datos después de haber eliminado la clave. Elimine la clave solo si hay un grave incidente de seguridad.
4. Seleccione **Eliminar clave** o **Cancelar**.

## Registros de auditoría

Puede descargar registros de auditoría para revisar las operaciones realizadas en sus claves, incluida la creación, rotación, eliminación, descifrado y descarga de registros. El registro de auditoría también incluye la siguiente información.

- Fecha y hora
- Tipo de evento
- Éxito o fracaso
- Identidad autenticada del servicio de llamadas
- Usuario
- Nombre de la clave

## Preguntas frecuentes

Pregunta:

¿Qué pasa si no renuevo mi licencia de Advanced Management?

Responder:

Si no renueva la licencia de Advanced Management, la funcionalidad Claves de cifrado administradas por el cliente cambia automáticamente a un estado deshabilitado.

Pregunta:

¿Qué sucede con mis datos clave si dejo de ser un cliente de Tableau Cloud?

Responder:

Según la directiva de datos de Tableau Cloud, hay un período de espera de 90 días antes de que se eliminen sus datos clave.

Pregunta:

¿Qué sucede si me mudo a otra región de Tableau Cloud?

Responder:

Los datos clave están en la instancia de Salesforce (KMS) que está en la misma región que su Tableau Cloud. Si desea mudarse a otra región, primero debe desactivar la función y ejecutar sus extracciones.