---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4800645e4ebd5e95e3673ae53f35e6a2c9ecc42b3fd0565057149289db458c84
title: "Tableau Cloud: Permitir conexiones en tiempo real a datos basados en SQL en la nube"
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/to_connect_live_sql.md
canonical_url: https://help.tableau.com/current/online/es-es/to_connect_live_sql.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b2e235c7d524d68a4fc6588d9242ff0f15eaa5a866dbb986f177f48cc3d9adf2
description: Allow live connections to SQL-based cloud data on Tableau Cloud.
products:
  - Tableau Cloud
---
[Saltar al contenido principal](#main-content)

# Permitir conexiones en tiempo real a datos hospedados en una plataforma en la nube

Tiene muchas opciones para administrar los datos subyacentes a sus libros de trabajo de Tableau Cloud. Puede elegir cómo mantener los datos actualizados según las necesidades de su negocio. Dependiendo de la fuente de datos, puede aprovechar una conexión en tiempo real o puede crear una extracción y definir un programa de extracción para mantener los datos actualizados. También puede insertar credenciales o solicitar a los usuarios que indiquen las credenciales para acceder a los datos cuando abran las vistas conectadas al contenido.

Si realiza el mantenimiento de datos relacionales en una plataforma en la nube, puede usar conexiones en tiempo real con los datos al publicar libros de trabajo y fuentes de datos en Tableau Cloud. Al usar una conexión en tiempo real, no es necesario publicar una extracción estática de los datos.

## Habilitar las conexiones cifradas

El uso de conexiones cifradas mediante SSL es una opción para estas fuentes de datos subyacentes. Puede habilitar el cifrado SSL para las conexiones a sus datos SQL alojados cuando crea la conexión en Tableau Desktop. Complete los siguientes pasos para habilitar las conexiones cifradas.

> [!TIP]
> 
> **Consejo:** Compruebe que Tableau Cloud está en la lista de admisión de su proveedor de datos.

1. En Tableau Desktop, conéctese a los datos.
2. En el cuadro de diálogo Conexión de servidor, marque la casilla de verificación Requerir SSL.
3. Para PostgreSQL, conexiones compatibles con SQL Server y otras conexiones que no tienen una opción para insertar certificados en la fuente de datos, haga clic en Aceptar para finalizar.
    
    En algunas conexiones compatibles, el texto enlazado aparece en la casilla de verificación Requerir SSL. Esto indica que puede especificar un archivo de certificado alternativo, como un certificado autofirmado.
4. (Opcional) Utilice un certificado autofirmado u otro certificado personalizado para conectarse a estos datos mediante SSL.
    
    1. Seleccione el texto enlazado que aparece.
        
        ![](/tableau/current/es-es/online/es-es/Img/to_connect_live_sql1.png)
    2. En el cuadro de diálogo Configurar y usar certificado SSL, especifique el archivo **.pem** del certificado.
        
        Por ejemplo, para las conexiones de MySQL a datos hospedados en Amazon RDS, puede apuntar al archivo de certificado autofirmado de Amazon en [esta dirección](https://rds.amazonaws.com/doc/mysql-ssl-ca-cert.pem).

### Certificados que no son de confianza

Si utiliza certificados que no son de confianza para Tableau Online, como certificados autofirmados o certificados firmados por la CA interna de su empresa, es posible que tenga problemas para conectarse desde Tableau Cloud. Pruebe una de las siguientes soluciones.

- Si su conector permite insertar certificados personalizados, utilícelo. (Este es el método utilizado en la sección anterior)
- Obtenga nuevos certificados para su base de datos que estén firmados por una CA pública de confianza.
- Utilice [Tableau Bridge](https://help.tableau.com/current/online/es-es/to_sync_local_data.htm), que es el proxy de conexión de Tableau. Puede configurar sus certificados para que sean fiables en el equipo que ejecuta Bridge, ya sea utilizando archivos TDC, archivos de propiedades o instalando sus certificados en el almacén de confianza del sistema Windows.

### Conectores compatibles

Consulte la pestaña "Tableau Cloud" en el tema [Creators: Conectarse a los datos en la Web](https://help.tableau.com/current/online/es-es/creator_connect.htm#connector_list) para ver la lista de conectores admitidos.

Para obtener más información acerca de las características admitidas por conector, consulte el tema sobre su conector específico en la sección [Conectores compatibles](https://help.tableau.com/current/pro/desktop/es-es/exampleconnections_overview.htm) en la ayuda del usuario de Tableau.

**Nota:** No todos los conectores de esta lista son compatibles con Tableau Prep Conductor. Para ver la lista de conectores compatibles, abra Tableau Prep Builder y expanda el panel Conectar.

## Consulte también

- [Ejemplos de conector](https://help.tableau.com/current/pro/desktop/es-es/help.htm#exampleconnections_overview.htm) en la ayuda de Tableau