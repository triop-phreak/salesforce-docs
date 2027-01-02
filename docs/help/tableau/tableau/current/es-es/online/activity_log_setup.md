---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fb238543137d79266ae22fc4f96e160b5a5fa79e464ca38558112ccfb1b6a557
title: Configurar registro de actividad
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/activity_log_setup.md
canonical_url: https://help.tableau.com/current/online/es-es/activity_log_setup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a9a5d4887dfbdb7c4a2b7c45a79955fb1d5b6f18b10b7c973b415349525a59c3
description: Configuration steps for setting up the Activity Log.
products:
  - Tableau Advanced Management
---
[Saltar al contenido principal](#main-content)

# Configurar registro de actividad

> [!TIP]
> 
> **Importante:** Entre el 16 y el 31 de marzo de 2026, la funcionalidad Registro de actividad de Tableau Cloud se migró a Hyperforce.Para obtener más información sobre las actualizaciones de directivas necesarias y las nuevas estructuras de carpetas, consulte [Acerca de la migración de Hyperforce](#hyperforce-migration).

El Registro de actividad contiene eventos detallados para su implementación de Tableau que puede usar para fines de cumplimiento, supervisión y auditoría.Debe completar los siguientes pasos para usar el Registro de actividad.

## Requisitos previos

Para usar el registro de actividad, debe contar con lo siguiente:

- Tableau Cloud con Advanced Management
- Cuenta de Amazon Web Services (AWS)
- Depósito de Amazon Simple Storage Service (S3) para recibir datos
    
    - Creará un depósito de Amazon S3 como parte del proceso de configuración.Amazon S3 es actualmente la única opción admitida para una integración directa de sincronización de almacenamiento en la nube.
    - Debe crear el depósito de Amazon S3 en la misma región de AWS donde esté alojado el sitio de Tableau Cloud.Para obtener más información sobre las ubicaciones de los datos, consulte [Seguridad en la nube](https://help.tableau.com/current/online/es-es/to_security.htm#data-location) y [Direcciones IP para la autorización de proveedores de datos](https://help.tableau.com/current/online/es-es/to_keep_data_fresh.htm#safelist).
        
        **Importante:** Los pods de la región Europa-Irlanda se han trasladado a la región Europa-Alemania como parte de la migración de Tableau Cloud a Hyperforce.Si su sitio residía en un pod de Europa - Irlanda, deberá reconfigurar el Registro de actividad para usar un depósito de AWS S3 en la nueva región: Europa - Alemania.Para obtener más información, consulte [Cambiar de región de AWS para sitios en pods de Europa a Irlanda](#hyperforce) más abajo.
- Clave de una sola región de AWS Key Management Service (KMS) para el depósito de Amazon S3 que crea durante la configuración.

## Acerca de la migración de Hyperforce

En marzo de 2026, la funcionalidad Registro de actividad se migró a Hyperforce para mejorar el cumplimiento y reforzar la seguridad, la privacidad y la disponibilidad regional.Este cambio de infraestructura trasladó el Registro de actividad a una arquitectura regional, lo que requiere el uso de roles de IAM específicos de la región para la entrega de registros.

### Requisitos de la directiva

Las políticas de S3, del servicio de administración de claves y de VPC requieren el rol y el ID de IAM específicos de la región donde esté alojado su sitio.Estos valores de Hyperforce específicos de la región sustituyen al anterior rol de IAM de Tableau (`arn:aws:iam::061095916136:role/prod-replication-rule-role`) y al ID (`AROAQ4OMZWJUBZG3DRFW5`).Utilice la tabla [Asignación de roles por región](#role-mapping-by-region) para encontrar los valores correctos para su sitio.

Para obtener más información sobre la migración, consulte [Cambios en el registro de actividad de Tableau Cloud debido a la migración de Hyperforce](https://help.salesforce.com/s/articleView?id=005232922&type=1) en la ayuda de Salesforce.

### Estructura de carpetas

La migración a Hyperforce actualizó la organización de los archivos de eventos en los buckets de S3 a una jerarquía basada en la fecha y la hora en que se procesaron los eventos.

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 20%;"><col style="width: 40%;"><col style="width: 40%;"></colgroup><tbody><tr><td></td><th>Antes de la migración</th><th>Después de la migración</th></tr><tr><th>Patrón de almacenamiento</th><td><code>eventCategory={}/ts={}/FILE</code></td><td><code>y={}/m={}/d={}/h={}/eventType={}/FILE</code></td></tr><tr><th>Ejemplo de ruta de S3</th><td><code>eventCategory=security/ts=20250802T064500Z/part-0-32708-online</code></td><td><code>y=2025/m=08/d=02/h=06/eventType=activity_log_settings_change/ActivityLog-88974c0f-d35a-4743-bd55-7fccce1d54a7-0-346425.txt</code></td></tr></tbody></table>

### Atributos de evento

Los eventos del registro de actividad registrados en Hyperforce incluyen el atributo `eventProcessedTime`.Este atributo representa la marca de tiempo aproximada de cuando el evento estuvo disponible en el Registro de actividad.Para obtener más información, consulte [Referencia de tipo de evento de sitio de registro de actividad](https://help.tableau.com/current/online/es-es/activity_log_schema.htm).

## Paso 1:Crear una cuenta de AWS

Si aún no tiene una cuenta de Amazon Web Services (AWS), puede [registrarse para obtener una cuenta de AWS](https://portal.aws.amazon.com/billing/signup?nc2=h_ct&src=header_signup&redirect_url=https%3A%2F%2Faws.amazon.com%2Fregistration-confirmation#/start/email) en el sitio web de AWS.

## Paso 2:Crear un depósito de Amazon S3 y configurar permisos

1. Cree un depósito de Amazon S3 para recibir sus datos de registro.Para obtener más información, consulte [Crear un depósito](https://docs.aws.amazon.com/AmazonS3/latest/userguide/create-bucket-overview.html) en el sitio web de AWS.
2. Configure el depósito de Amazon S3 con la siguiente configuración:
    
    1. En Propiedad del objeto, seleccione ACL deshabilitadas (recomendado).Esto garantiza que el propietario del depósito sea el propietario de todos los objetos escritos en él.
    2. En Control de versiones del depósito, seleccione Habilitar.El control de versiones del depósito debe estar habilitado para replicar objetos.
    3. En Cifrado predeterminado, seleccione Habilitar.
    4. Elija Servicio de administración de claves de AWS (SSE-KMS).
    5. Elija Indicar el ARN de la clave de AWS KMS.
    6. Haga clic en el botón Crear clave que aparece para crear una nueva clave de AWS Key Management Service (KMS).
        
        **Nota:** No se admiten las claves multirregionales de KMS.
    7. Seleccione el tipo Clave simétrica y Uso de la clave de cifrado y descifrado.
    8. Nombre la clave con un alias y luego haga clic hasta la página Revisar.
    9. Agregue esta declaración a la lista de declaraciones de la directiva de claves.Utilice la tabla [Asignación de roles por región](#role-mapping-by-region) para encontrar su rol específico de región y luego reemplace `HYPERFORCE-IAM-ROLE`.
        
        {
            "Sid": "AllowTableauS3ReplicationSourceRoleToUseTheKey",
            "Effect": "Allow",
            "Principal": {
                "AWS": \[
                    "HYPERFORCE-IAM-ROLE"
                \]
            },
            "Action": \[
                "kms:GenerateDataKey",
                "kms:Encrypt"
            \],
            "Resource": "\*"
        }
        
        **Nota:** Esta declaración permite que el rol de IAM de Hyperforce cifre los objetos colocados en el bucket de Amazon S3.Para obtener más información, consulte [Uso del cifrado del lado del servidor con claves de AWS KMS (SSE-KMS)](https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingKMSEncryption.html) en el sitio web de AWS.
        
        - “kms:GenerateDataKey” se utiliza para generar una clave de datos para cifrar réplicas de objetos.
        - “kms:Encrypt” se usa para cifrar las réplicas de objetos creadas en el depósito S3 de destino.
        - “Recurso”: “\*” otorga permiso para la clave KMS solo al rol de replicación y no permite que el rol eleve sus permisos.
    10. Haga clic en Finalizar para crear la clave KMS.
    11. Haga clic en Crear depósito para crear el depósito de Amazon S3.
3. Actualice los permisos en la directiva de depósito de Amazon S3.

1. Abra el depósito de Amazon S3 y haga clic en la pestaña Permisos.
2. Ubique la sección Directiva del depósito y haga clic en Editar.
3. Agregue esta declaración a la lista de declaraciones de la directiva del bucket.
    
    - Reemplace `S3-BUCKET-NAME` con el nombre del bucket.
    - Utilice la tabla [Asignación de roles por región](#role-mapping-by-region) para encontrar su rol específico de región y luego reemplace `HYPERFORCE-IAM-ROLE`.
    
    {
        "Sid": "TableauS3ReplicationRoleAccess",
        "Effect": "Allow",
        "Principal": {
            "AWS": \[
                "HYPERFORCE-IAM-ROLE"
            \]
        },
        "Action": \[
            "s3:ReplicateObject",
            "s3:ReplicateDelete"
        \],
        "Resource": \[
            "arn:aws:s3:::S3-BUCKET-NAME",
            "arn:aws:s3:::S3-BUCKET-NAME/\*"
        \]
    }
    
    **Nota:** Esta declaración permite que el rol de IAM de Hyperforce replique objetos en el bucket.Para obtener más información, consulte [Otorgar permisos cuando los buckets de origen y destino pertenecen a diferentes cuentas de AWS](https://docs.aws.amazon.com/AmazonS3/latest/userguide/setting-repl-config-perm-overview.html#setting-repl-config-crossacct) en el sitio web de AWS.
    
    - Usando "\*" y "<path> /\*" otorga acceso a todos los prefijos en el bucket especificado y la ruta en el bucket, respectivamente.
    - Los permisos "s3:ReplicateObject" y "s3:ReplicateDelete" son los permisos mínimos necesarios para replicar objetos y eliminar marcadores correctamente.
4. Opcional.Si su depósito de destino tiene una directiva que restringe el acceso a través de un punto de enlace de Amazon Virtual Private Cloud (VPC), debe cambiar la directiva del depósito además de TableauS3ReplicationRoleAccess que acaba de agregar.Para obtener más información, consulte [¿Cómo permito que solo determinados puntos de enlace de la VPC o direcciones IP accedan a mi bucket de Amazon S3?](https://aws.amazon.com/premiumsupport/knowledge-center/block-s3-traffic-vpc-ip/) en el sitio web de AWS.
    
    Si la directiva de depósito actual contiene una restricción de VPC como esta:
    
    {
        "Sid": "Restricted VPC Access",
        "Effect": "Deny",
        "Principal": "\*",
        "Action": "s3:\*",
        "Resource": \[
            "arn:aws:s3:::S3-BUCKET-NAME",
            "arn:aws:s3:::S3-BUCKET-NAME/\*"
        \],
        "Condition": {
            "StringNotEquals": {
                "aws:SourceVpc": "vpc-<ID>"
            }
        }
    }
    
    Luego edite la lista de “Condición”.Utilice la tabla [Asignación de roles por región](#role-mapping-by-region) para encontrar el rol y el ID de rol específicos de su región y, a continuación, reemplace `HYPERFORCE-IAM-ROLE` y `HYPERFORCE-IAM-ROLE-ID`.
    
    "StringNotLike": {
        "aws:userId": \["HYPERFORCE-IAM-ROLE-ID:\*"\]
    },
    "ArnNotLike": {
        "aws:PrincipalArn": "HYPERFORCE-IAM-ROLE"
    }
    
    La directiva editada debería parecerse a esto:
    
    {
        "Sid": "Restricted VPC Access",
        "Effect": "Deny",
        "Principal": "\*",
        "Action": "s3:\*",
        "Resource": \[
            "arn:aws:s3:::S3-BUCKET-NAME",
            "arn:aws:s3:::S3-BUCKET-NAME/\*"
        \],
        "Condition": {
            "StringNotLike": {
                "aws:userId": \["HYPERFORCE-IAM-ROLE-ID:\*"\]
            },
            "ArnNotLike": {
                "aws:PrincipalArn": "HYPERFORCE-IAM-ROLE"
            },
            "StringNotEquals": {
                "aws:SourceVpc": "vpc-<ID>"
            }
        }
    }
    
    Esta directiva permite explícitamente que el rol de IAM de Hyperforce sea ReplicateObject y ReplicateDelete.También excluye el rol de la declaración de denegación de VPC explícita existente.
5. Haga clic en Guardar cambios.

## Asignación de roles por región

Utilice esta tabla para buscar el rol y el ID específicos de su región al configurar políticas de S3, KMS y VPC.

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 14%;"><col style="width: 14%;"><col style="width: 14%;"><col style="width: 14%;"><col style="width: 14%;"><col style="width: 14%;"></colgroup><tbody><tr><th colspan="2">Ubicación</th><td><b>Región de Hyperforce</b></td><td style="font-weight: bold;">Pod (<b>nombre del pod</b>)</td><td><b>Rol de IAM de Hyperforce</b></td><td><b>ID de rol de IAM de Hyperforce</b></td></tr><tr><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="6">Asia-Pacífico</td><td><p>Australia</p></td><td><p>ap-southeast-2</p></td><td><p>prod-apsoutheast-a</p></td><td><p>arn:aws:iam::667498515984:role/prod-replication-rule-role</p></td><td><p>AROAZW2QDBYIELBSU3VDC</p></td></tr><tr><td>India</td><td>ap-south-2</td><td>prod-in-a</td><td>arn:aws:iam::119877853097:role/prod-replication-rule-role</td><td>AROARX2KG36USNTHK2AAX</td></tr><tr><td><p>Indonesia</p></td><td><p>ap-southeast-3</p></td><td><p>prod-apsoutheast-c</p></td><td><p>arn:aws:iam::892386869973:role/prod-replication-rule-role</p></td><td><p>AROA47RTHALKXJHOEM32G</p></td></tr><tr><td><p>Japón</p></td><td><p>ap-northeast-1</p></td><td><p>prod-apnortheast-a</p></td><td><p>arn:aws:iam::349070092441:role/prod-replication-rule-role</p></td><td><p>AROAVCRRS5CM6KOVJGVDJ</p></td></tr><tr><td><p>Singapur</p></td><td><p>ap-southeast-1</p></td><td><p>prod-apsoutheast-b</p></td><td><p>arn:aws:iam::005102551263:role/prod-replication-rule-role</p></td><td><p>AROAQCMBCYDP4EQ7BSYPQ</p></td></tr><tr><td>Corea del Sur</td><td>ap-northeast-2</td><td>prod-kr-a</td><td>arn:aws:iam::943538517075:role/prod-replication-rule-role</td><td>AROA5XL2HGRJVG2MZNCKD</td></tr><tr><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;">Canadá</td><td><p>Quebec</p></td><td><p>ca-central-1</p></td><td><p>prod-ca-a</p></td><td><p>arn:aws:iam::075540750887:role/prod-replication-rule-role</p></td><td><p>AROARDFUUMITZCISXK6GD</p></td></tr><tr><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="4">Europa</td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="2">Alemania</td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="2">eu-central-1</td><td><p>dub01 (DUB01)</p></td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="2">arn:aws:iam::337853574888:role/prod-replication-rule-role</td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="2">AROAU5KNEN3UM57STAJFK</td></tr><tr><td><p>eu-west-1a (EW1A)</p></td></tr><tr><td>Suiza</td><td>eu-central-2</td><td>prod-ch-a</td><td>arn:aws:iam::623102672691:role/prod-replication-rule-role</td><td>AROAZCE6QH4Z33FOSZXGJ</td></tr><tr><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="1">Reino Unido</td><td><p>eu-west-2</p></td><td><p>prod-uk-a</p></td><td><p>arn:aws:iam::112108976196:role/prod-replication-rule-role</p></td><td><p>AROARUGRXHBCNE3KR64LZ</p></td></tr><tr><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="5">Oeste de los Estados Unidos</td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="5">Oregón</td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="5">us-west-2</td><td><p>10ax (10AX)</p></td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="5">arn:aws:iam::675003682462:role/prod-replication-rule-role</td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="5">AROAZ2KK2Z2PMO2HWNLWH</td></tr><tr><td><p>10ay (10AY)</p></td></tr><tr><td><p>10az (10AZ)</p></td></tr><tr><td><p>uw2b (UW2B)</p></td></tr><tr><td><p>prod-uswest-c</p></td></tr><tr><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="4">Este de los Estados Unidos</td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="4">Virginia</td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="4">us-east-1</td><td><p>prod-useast-a</p></td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="4">arn:aws:iam::792479604904:role/prod-replication-rule-role</td><td style="vertical-align: middle;padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" rowspan="4">AROA3RA3XECUCMUTXI34R</td></tr><tr><td><p>prod-useast-b</p></td></tr><tr><td><p>us-east-1 (useast-1)</p></td></tr><tr><td><p>prod-useast-c</p></td></tr></tbody></table>

## Paso 3:Configure Tableau Cloud

1. Vaya a su sitio de Tableau.
2. En la página Configuración, seleccione la pestaña Integraciones.
3. En la sección Registro de actividad, seleccione el botón Habilitar.
4. En el cuadro de diálogo Configurar conexión, indique lo siguiente:
    
    1. En el cuadro Número de cuenta de AWS, especifique el número de cuenta de AWS de 12 dígitos.Este es el número de cuenta de AWS asociado con la ubicación de su depósito de Amazon S3.
    2. En el cuadro Nombre del depósito de S3, especifique el nombre del depósito de Amazon S3 donde se enviarán los archivos del registro de actividad.Este es el depósito de Amazon S3 que creó en el [Paso 2:Crear un depósito de Amazon S3 y configurar permisos](#Step2CreateS3Bucket).Debe ser un nombre válido de acuerdo con los requisitos de nombre de depósito de AWS.
    3. En el cuadro ARN de clave de KMS, especifique el nombre de recurso de Amazon (ARN) de la clave de KMS creada en el [Paso 2:Crear un depósito de Amazon S3 y configurar permisos](#Step2CreateS3Bucket).[Paso 2:Crear un depósito de Amazon S3 y configurar permisos](#Step2CreateS3Bucket).El número de cuenta en el ARN debe coincidir con el número de cuenta de AWS proporcionado y tener un formato válido (es decir: arn:aws:kms:_<región>_:_<IDdeCuenta>_:key/_<IDdeClave>_).
5. Haga clic en Enviar.
    
    La columna de estado de la conexión mostrará En curso cuando el sistema intente replicar un archivo de texto en el depósito de Amazon S3 de destino para probar la conexión.
    
    Una vez que el archivo se haya replicado correctamente en el depósito de Amazon S3 de destino, la columna de estado de la conexión indicará Verificación pendiente y mostrará un widget para ingresar "Contenido del archivo de prueba".Es posible que deba actualizar la página para ver las actualizaciones.

## Verificar la replicación del archivo de seguridad

1. Vaya al depósito de destino de Amazon S3 y busque la carpeta que comienza con siteLuid (el resto del nombre es el identificador único del sitio).
2. Encuentre el archivo de texto llamado `SECURITY_VERIFICATION_FILE.txt`.
3. Descargue y abra el archivo de texto.
4. Copie el contenido de texto en el archivo.
5. Regrese a la página Configuración y pegue el contenido del texto en el campo de entrada Contenido del archivo de texto y luego haga clic en Enviar.
6. Si el contenido enviado es correcto, el estado de la conexión cambia a Activo.El registro de actividad ahora está habilitado y los datos comenzarán a replicarse en el depósito de Amazon S3 de destino.
7. Si el contenido enviado es incorrecto, se mostrará un mensaje de error.Compruebe que el contenido se haya copiado correctamente sin caracteres ni espacios adicionales.

## Solución de problemas

### ¿No aparece el archivo de verificación de seguridad?

- El archivo podría tardar hasta 15 minutos en aparecer en el depósito de destino de Amazon S3 debido a las limitaciones de Amazon S3.
    
    Si el estado de la conexión dice "En progreso", el archivo todavía está intentando replicarse.Para obtener más información, consulte [Resolución de problemas de replicación](https://docs.aws.amazon.com/AmazonS3/latest/userguide/replication-troubleshoot.html) en el sitio web de AWS.
- Un estado de conexión de Fallido significa que el archivo no se pudo replicar correctamente.
    
    Confirme que los permisos en la directiva de depósito de Amazon S3 y la directiva de claves de AWS Key Management Service (KMS) contienen las declaraciones adecuadas.Para obtener más información, consulte los siguientes temas en el sitio web de AWS.
    
    - [Solución de problemas de replicación](https://docs.aws.amazon.com/AmazonS3/latest/userguide/replication-troubleshoot.html)
    - [Configurar la replicación cuando los depósitos de origen y destino pertenecen a cuentas diferentes](https://docs.aws.amazon.com/AmazonS3/latest/userguide/replication-walkthrough-2.html)
    - [Configuré la replicación entre mis cubos, pero los objetos nuevos no se replican.¿Cómo puedo solucionar esto?](https://help.tableau.com/current/online/es-es/%3Chttps://aws.amazon.com/premiumsupport/knowledge-center/s3-troubleshoot-replication/#:~:text=Para solucionar problemas de objetos que son objeto del depósito de origen.>)

### Otras configuraciones que se requieren para que los archivos de registro lleguen al depósito de Amazon S3

- El depósito de Amazon S3 tiene habilitado el Control de versiones del depósito (en Propiedades > Control de versiones del depósito).
- El depósito de Amazon S3 tiene activado Bloquear todo el acceso público (en Permisos > Bloquear acceso público (configuración del depósito)).
- El depósito de Amazon S3 tiene los siguientes permisos de ACL solo para el "propietario del depósito" (en Permisos > Lista de control de acceso (ACL)):
    
    - Objetos: Listar, Escribir
    - ACL del depósito: lectura, escritura
- La directiva de permisos de claves de KMS contiene la declaración del [Paso 2:Crear un depósito de Amazon S3 y configurar permisos](#Step2CreateS3Bucket), paso 2. i. (en Propiedades > Cifrado predeterminado, haga clic en el ARN debajo del ARN de la clave de AWS KMS para ir a la directiva de claves de KMS).
- El depósito de Amazon S3 tiene el cifrado predeterminado habilitado y la clave del depósito habilitada (en Propiedades > Cifrado predeterminado).
- La directiva de permisos del depósito de Amazon S3 (en Permisos > Directiva del depósito) coincide exactamente con la de las instrucciones.Asegúrese de haber reemplazado el valor de ejemplo "S3-BUCKET-NAME" con el depósito de Amazon S3 que acaba de crear.

### Cambiar de región de AWS para sitios en pods de Europa a Irlanda

De agosto de 2024 a marzo de 2025, los sitios de Tableau Cloud se migraron a Salesforce [Hyperforce](https://help.salesforce.com/s/articleView?id=000388902&type=1).Como parte de la migración, los pods de la región de Irlanda se trasladaron a la región de Alemania.Si su sitio residía en un pod de Irlanda, deberá reconfigurar el Registro de actividad para usar un depósito de AWS S3 en la nueva región: Alemania.