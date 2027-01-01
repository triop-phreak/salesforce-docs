---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: 3a063a344323c62f25b5e87fa0836acd75d3e06ead299fb8c476c33d0775dd49
title: "Modelo de responsabilidad compartida: patrones"
collection: architect
version: next
locale: es-mx
portal_url: https://docs.salesforce.com/architect/next/es-mx/well-architected/guides/trust-shared-responsibility-patterns.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/es-mx/well-architected/guide/trust-shared-responsibility-patterns.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: 6e3623f46fdc42f1aeed3512a5e37dfa06af5ea9dcddd968bc7f6a82eb8be58d
products:
  - Marco bien estructurado
  - Architect Site Content Repo
---
# Modelo de responsabilidad compartida: patrones

Obtenga más información acerca de Well-Architected [Confide](https://staging.architect.salesforce.com/docs/architect/es-mx/well-architected/guide/trust.html) → [El modelo de responsabilidad](https://staging.architect.salesforce.com/docs/architect/es-mx/well-architected/guide/trust.html#the-shared-responsibility-model) compartida

## Comprender las responsabilidades de la plataforma

**Patrones**

| Dónde buscar | Qué aspecto tiene |
| --- | --- |
| Plataforma \| Seguridad                       | ✅ Los diseños de arquitectura asumen que la seguridad física del centro de datos, la vigilancia y las salvaguardas medioambientales son gestionadas por Salesforce (o AWS para Hyperforce) |
| Plataforma \| Seguridad                       | ✅ Los diseños de seguridad de red aprovechan la mitigación de DDoS proporcionada por la plataforma y los sistemas de detección de intrusos sin inversión duplicada |
| Plataforma \| Seguridad                       | ✅ Todo el cifrado de tráfico en tránsito (TLS 1,2+) y en reposo (AES-256) se proporciona por la infraestructura de plataforma |
| Plataforma \| Seguridad                       | ✅ El endurecimiento de la plataforma, la gestión de vulnerabilidades y la implementación de parches son responsabilidades de Salesforce; los arquitectos planifican alrededor de plazos de mantenimiento programados |
| Plataforma \| Seguridad                       | ✅ La seguridad de múltiples arrendatarios y la arquitectura de aislamiento de arrendatarios garantizando la separación de datos son garantías proporcionadas por la plataforma |
| Plataforma \| Cumplimiento                     | ✅ Las certificaciones de cumplimiento de plataforma (SOC 1/2/3, ISO 27001/27017/27018, FedRAMP para ofertas de Government Cloud, HIPAA, PCI DSS, GDPR) están disponibles en Trust.salesforce.com y compliance.salesforce.com |
| Plataforma \| Seguridad                       | ✅ Los servicios de cifrado de plataforma y la infraestructura de copia de seguridad son funciones gestionadas por plataforma que los arquitectos aprovechan sin responsabilidad de implementación |

**Antipatrones**

| Dónde buscar | Aspecto negativo |
| --- | --- |
| Plataforma \| Seguridad                       | ⚠️ Los diseños de arquitectura incluyen controles de seguridad física personalizados, defensas perimetrales de red o funciones proporcionadas por plataforma de duplicación de endurecimiento a nivel de sistema operativo |
| Plataforma \| Seguridad                       | ⚠️ Las revisiones de seguridad cuestionan el cifrado de plataforma en periodos de inactividad o la seguridad de red sin consultar la documentación Trust.salesforce.com de los controles existentes |
| Plataforma \| Cumplimiento                     | ⚠️ Las evaluaciones de cumplimiento vuelven a auditar controles de seguridad de infraestructura de plataforma en vez de aprovechar las certificaciones SOC 2/ISO existentes |
| Plataforma \| Seguridad                       | ⚠️ La arquitectura asume la responsabilidad de parchear la infraestructura de la plataforma o gestionar el aislamiento de múltiples arrendatarios |

## Comprender las responsabilidades de los clientes

**Patrones**

| Dónde buscar | Qué aspecto tiene |
| --- | --- |
| Plataforma \| Identidad                       | ✅ Gestión de identidad y acceso (funciones, perfiles, conjuntos de permisos, MFA, SSO, menor privilegio) están diseñados y configurados por arquitectos |
| Plataforma \| Identidad                       | ✅ Gestión del ciclo de vida de los usuarios y procesos de recertificación de acceso se implementan con revisiones trimestrales documentadas |
| Plataforma \| Datos                           | ✅ La regulación de datos incluyendo clasificación, enmascaramiento, seguridad a nivel de objeto/campo/registro, permisos CRUD y reglas de colaboración son responsabilidades del arquitecto |
| Plataforma \| Integración                    | ✅ La seguridad de integración (OAuth 2.0, autenticación JWT, credenciales nombradas, extremos seguros, validación de sistemas externos) está diseñada y mantenida por arquitectos |
| Plataforma \| Seguridad                       | ✅ Las funciones de monitoreo y respuesta (Monitoreo de eventos, seguimientos de auditoría, integración de SIEM, procedimientos de respuesta ante incidentes) están implementadas por arquitectos |
| Plataforma \| Desarrollo                    | ✅ La seguridad de la aplicación incluyendo código personalizado seguro (Apex, Lightning), validación de entrada, prevención de inyección y prácticas de desarrollo seguro son responsabilidades de arquitecto y desarrollador |
| Plataforma \| Cumplimiento                     | ✅ Las soluciones mantienen la postura de cumplimiento a través de la gestión de privacidad/consentimiento, políticas de retención de datos y configuración de cumplimiento alineadas con requisitos normativos |

**Antipatrones**

| Dónde buscar | Aspecto negativo |
| --- | --- |
| Plataforma \| Identidad                       | ⚠️ La gestión de identidad y acceso se trata como "seguridad de plataforma" sin diseñar funciones, perfiles, conjuntos de permisos o requisitos de MFA |
| Plataforma \| Datos                           | ⚠️ Se supone que la regulación de datos está proporcionada por plataforma; no se configura ninguna clasificación de datos, reglas de colaboración o seguridad a nivel de campo |
| Plataforma \| Integración                    | ⚠️ La seguridad de integración se basa en controles a nivel de red sin implementar OAuth, gestión de credenciales o validación de extremos |
| Plataforma \| Seguridad                       | ⚠️ Monitoreo y respuesta ante incidentes se tratan como responsabilidades de Salesforce; no existen procedimientos de Monitoreo de eventos, integración de SIEM o respuesta |
| Plataforma \| Desarrollo                    | ⚠️ La seguridad del código personalizado no está validada; se acumulan vulnerabilidades de inyección, falta de aplicación CRUD/FLS y patrones inseguros |
| Plataforma \| Cumplimiento                     | ⚠️ La configuración de cumplimiento nunca se implementa; las soluciones infringen los requisitos normativos a pesar de las certificaciones de plataforma |

## Aprovechamiento de certificaciones de plataforma

**Patrones**

| Dónde buscar | Qué aspecto tiene |
| --- | --- |
| Plataforma \| Cumplimiento                     | ✅ Se hace referencia a las certificaciones de plataforma (SOC 2 Type II, ISO 27001, FedRAMP para ofertas de Government Cloud, HIPAA, PCI DSS, RGPD) en la documentación de cumplimiento como que cubren responsabilidades de infraestructura |
| Plataforma \| Cumplimiento                     | ✅ Preparación de auditoría aprovecha la documentación Trust.salesforce.com y compliance.salesforce.com para controles de infraestructura de plataforma |
| Plataforma \| Cumplimiento                     | ✅ La documentación de cumplimiento delinea claramente las certificaciones proporcionadas por la plataforma frente a los controles implementados por el arquitecto para soluciones personalizadas |
| Plataforma \| Arquitectura                   | ✅ Los objetos personalizados, el código Apex, las integraciones y las configuraciones están diseñados para mantener la postura de cumplimiento que proporciona la plataforma |
| Plataforma \| Cumplimiento                     | ✅ La documentación de arquitectura asigna explícitamente cómo las soluciones personalizadas satisfacen los requisitos reguladores mientras aprovechan las certificaciones de plataforma |
| Plataforma \| Cumplimiento                     | ✅ Las certificaciones regionales y los requisitos de cumplimiento dirigen la selección de regiones Hyperforce durante el aprovisionamiento de la organización |

**Antipatrones**

| Dónde buscar | Aspecto negativo |
| --- | --- |
| Plataforma \| Cumplimiento                     | ⚠️ Se asume que las certificaciones de plataforma cubren todas las obligaciones de cumplimiento; no se implementan controles de soluciones personalizadas |
| Plataforma \| Cumplimiento                     | ⚠️ Preparación de auditoría intenta volver a auditar controles de infraestructura de plataforma en vez de hacer referencia a certificaciones existentes |
| Plataforma \| Arquitectura                   | ⚠️ El código personalizado, las configuraciones y las integraciones infringen los requisitos de cumplimiento a pesar de que la plataforma tenga las certificaciones apropiadas |
| Plataforma \| Cumplimiento                     | ⚠️ La documentación de cumplimiento no separa claramente las certificaciones de plataforma de los controles implementados por arquitectos |
| Plataforma \| Cumplimiento                     | ⚠️ La arquitectura carece de asignación documentada de cómo las soluciones personalizadas mantienen la postura de cumplimiento mientras aprovechan las certificaciones de plataforma |

## Comprensión de límites de responsabilidad

**Patrones**

| Dónde buscar | Qué aspecto tiene |
| --- | --- |
| Plataforma \| Seguridad                       | ✅ Los procedimientos de respuesta ante incidentes documentan la colaboración: Salesforce proporciona detección y respuesta de plataforma; los arquitectos proporcionan detección y respuesta a nivel de solución |
| Plataforma \| Seguridad                       | ✅ Las responsabilidades de gestión de vulnerabilidades están claramente documentadas: Salesforce parchea la plataforma; los arquitectos parchean el código personalizado y los paquetes instalados |
| Plataforma \| Seguridad                       | ✅ Monitoreo de seguridad combina eventos generados por plataforma (Monitoreo de eventos) con flujos de trabajo de análisis, alertas y respuestas configurados por arquitectos |
| Plataforma \| Arquitectura                   | ✅ Cada principio de diseño, sección de tema y elemento de lista de selección en pilar Trust se trata como responsabilidad del arquitecto dentro del Modelo de responsabilidad compartida |
| Plataforma \| Seguridad                       | ✅ Las decisiones de diseño hacen referencia explícita a límites del modelo de responsabilidad compartida, distinguiendo los controles proporcionados por la plataforma de los controles configurados por el arquitecto |
| Plataforma \| Arquitectura                   | ✅ Registros de decisiones de arquitectura documentan límites de responsabilidad para controles de seguridad, requisitos de cumplimiento y respuesta ante incidentes |
| Plataforma \| Seguridad                       | ✅ Las revisiones de seguridad validan que las responsabilidades del arquitecto (configuración, controles de acceso, código personalizado) se implementan de forma apropiada sobre la base proporcionada por la plataforma |

**Antipatrones**

| Dónde buscar | Aspecto negativo |
| --- | --- |
| Plataforma \| Seguridad                       | ⚠️ Los procedimientos de respuesta ante incidentes asumen que Salesforce gestiona todos los aspectos; no existen funciones de detección, respuesta o recuperación a nivel de soluciones |
| Plataforma \| Seguridad                       | ⚠️ La gestión de vulnerabilidades no trata el código personalizado; solo se consideran parches de plataforma |
| Plataforma \| Seguridad                       | ⚠️ El monitoreo de seguridad se basa completamente en herramientas nativas de plataforma sin flujos de trabajo de respuesta o análisis configurados por arquitectos |
| Plataforma \| Arquitectura                   | ⚠️ Las decisiones de diseño no hacen referencia al Modelo de responsabilidad compartida; existe confusión sobre quién asegura qué |
| Plataforma \| Arquitectura                   | ⚠️ Los registros de decisiones de arquitectura omiten los límites de responsabilidad; los supuestos de seguridad son implícitos en vez de explícitos |
| Plataforma \| Seguridad                       | ⚠️ Las revisiones de seguridad asumen que las certificaciones de plataforma eliminan las responsabilidades de seguridad del arquitecto |

## Responsabilidad de cumplimiento específica de la industria

**Patrones**

| Dónde buscar | Qué aspecto tiene |
| --- | --- |
| Atención sanitaria \| HIPAA                        | ✅ Shield Platform Encryption está activado para todos los campos que contienen información sanitaria protegida (PHI) |
| Atención sanitaria \| HIPAA                        | ✅ Seguimiento de auditoría de campo está configurado con retención cumpliendo el requisito de mantenimiento de registros de HIPAA para el seguimiento de acceso de PHI (confirmar el periodo actual con la regulación vigente) |
| Atención sanitaria \| HIPAA                        | ✅ Monitoreo de eventos está configurado para detectar patrones de acceso de PHI no autorizados con alertas enrutadas a equipos de seguridad |
| Atención sanitaria \| HIPAA                        | ✅ Las salvaguardas técnicas requeridas por la regla de seguridad HIPAA (controles de acceso, registro de auditoría, seguridad de transmisión) se implementan a través de la configuración del arquitecto |
| Financiero \| SOX/PCI                       | ✅ La separación de funciones se implementa a través del diseño de conjuntos de permisos que evita que los usuarios únicos creen y aprueben transacciones financieras |
| Financiero \| PCI DSS                       | ✅ Los números de cuenta principales completos (PAN) se mantienen fuera de Salesforce siempre que sea posible y se tokenizan a través de procesadores de pago para la reducción del ámbito; donde PAN debe almacenarse, utiliza Campos personalizados cifrados bajo controles de PCI DSS |
| Privacidad \| RGPD/CCPA                       | ✅ La gestión del consentimiento está implementada con flujos de trabajo granulares de seguimiento y retirada del consentimiento por propósito |
| Privacidad \| RGPD/CCPA                       | ✅ Los flujos de trabajo de derechos de titulares de datos (acceso, rectificación, borrado, portabilidad) se completan en el plazo de respuesta que establece la normativa vigente para su implementación |
| Privacidad \| RGPD/CCPA                       | ✅ La automatización de retención de datos purga datos cuando caduca el consentimiento o finalizan los periodos de retención |
| Gobierno \| FedRAMP                      | ✅ Salesforce Government Cloud se utiliza para cargas de trabajo gubernamentales reguladas que requieren el cumplimiento de FedRAMP |
| Gobierno \| FedRAMP                      | ✅ Los controles NIST 800-53 se asignan a la configuración de Salesforce con implementación documentada para cada control aplicable |
| Gobierno \| FedRAMP                      | ✅ El monitoreo continuo con Monitoreo de eventos se enruta a la infraestructura SIEM del gobierno para la detección de amenazas en tiempo real |

**Antipatrones**

| Dónde buscar | Aspecto negativo |
| --- | --- |
| Atención sanitaria \| HIPAA                        | ⚠️ La PHI se almacena en campos cifrados estándar sin Shield Platform Encryption o Field Audit Trail |
| Atención sanitaria \| HIPAA                        | ⚠️ Monitoreo de eventos no está configurado para detectar acceso de PHI no autorizado; las infracciones se producen sin ser detectadas |
| Financiero \| SOX/PCI                       | ⚠️ Los usuarios individuales pueden crear y aprobar transacciones financieras; no se aplica la separación de funciones |
| Financiero \| PCI DSS                       | ⚠️ Los números de cuenta principales completos (PAN) se almacenan en campos estándar de Salesforce sin cifrado en vez de utilizar la tokenización del procesador de pago o el almacenamiento cifrado compatible con PCI DSS |
| Privacidad \| RGPD/CCPA                       | ⚠️ La gestión del consentimiento no está implementada; los datos se procesan sin funciones granulares de consentimiento o retirada |
| Privacidad \| RGPD/CCPA                       | ⚠️ Las solicitudes de derechos de titulares de datos se gestionan manualmente a través del equipo legal en vez de automatizar el tamaño de la ventana de respuesta del reglamento |
| Privacidad \| RGPD/CCPA                       | ⚠️ La retención de datos es manual; los datos se acumulan indefinidamente a pesar del consentimiento caducado o la finalización del periodo de retención |
| Gobierno \| FedRAMP                      | ⚠️ Las cargas de trabajo gubernamentales reguladas se ejecutan en instancias de Salesforce comerciales en vez de Government Cloud |
| Gobierno \| FedRAMP                      | ⚠️ Los controles NIST 800-53 carecen de asignación documentada a la configuración de Salesforce; existen brechas de cumplimiento |
| Gobierno \| FedRAMP                      | ⚠️ Monitoreo de eventos no se enruta a SIEM gubernamental; no se cumplen los requisitos de monitoreo continuo |

## Inventario de activos de seguridad

**Patrones**

| Dónde buscar | Qué aspecto tiene |
| --- | --- |
| Plataforma \| Seguridad                       | ✅ Los usuarios con permisos críticos del sistema (Ver todos los datos, Modificar todos los datos, Gestionar usuarios) se inventarian y se siguen como activos de privilegios elevados |
| Plataforma \| Monitoreo de eventos Shield        | ✅ Monitoreo de eventos captura registros de eventos que cubren inicios de sesión, exportaciones de reportes y datos, cambios de permisos y llamadas de API para análisis de seguridad |
| Plataforma \| Monitoreo de eventos Shield        | ✅ Los registros de Monitoreo de eventos se enrutan a una plataforma SIEM externa para su correlación con eventos de seguridad que no sean de Salesforce |
| Integración \| SIEM                        | ✅ Las reglas de correlación SIEM detectan la distribución de privilegios, como cambios de permisos fuera de los plazos de cambio aprobados y anomalías de volumen de API por encima de la línea base |
| Integración \| SIEM                        | ✅ Los tableros SIEM proporcionan visibilidad sobre cambios de activos de seguridad como subvenciones de usuario privilegiado y exportaciones de datos |
| Plataforma \| Documentación                  | ✅ El inventario de activos de seguridad está documentado con categorías de activos (usuarios, datos, integraciones, paquetes, configuraciones), propietarios y cadencias de revisión |

**Antipatrones**

| Dónde buscar | Aspecto negativo |
| --- | --- |
| Plataforma \| Seguridad                       | ⚠️ El inventario de activos de seguridad se mantiene manualmente en hojas de cálculo que quedan desfasadas inmediatamente después de la creación |
| Plataforma \| Seguridad                       | ⚠️ Los activos de seguridad se siguen a través de tribal Knowledge sin inventario documentado y consultable accesible durante incidentes |
| Plataforma \| Seguridad                       | ⚠️ Las auditorías de seguridad se producen solo durante las revisiones de cumplimiento anuales sin monitoreo continuo entre auditorías |
| Plataforma \| Seguridad                       | ⚠️ El inventario de activos de seguridad se recopila pero nunca se revisa; las cuentas inactivas, las integraciones huérfanas y los permisos excesivos persisten indefinidamente |
| Plataforma \| Seguridad                       | ⚠️ Se realiza un seguimiento de los usuarios de integración oficiales pero las unidades de negocio crean aplicaciones conectadas ad-hoc omitiendo la revisión de seguridad y las políticas de rotación de credenciales |
| Plataforma \| Monitoreo de eventos Shield        | ⚠️ Monitoreo de eventos está activado pero los eventos no se enrutan a SIEM; los eventos de seguridad permanecen en silos en Salesforce sin correlación |
| Plataforma \| Integración                    | ⚠️ Las integraciones de TI paralelas omiten el seguimiento del inventario; la actividad de API no autorizada crea riesgos de exfiltración de datos |
