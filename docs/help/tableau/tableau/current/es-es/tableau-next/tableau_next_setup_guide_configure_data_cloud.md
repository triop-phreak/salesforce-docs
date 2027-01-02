---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f597bc7e438a1b4e8a417e6b5054267879662383ebcd2629dba8475f993b6100
title: "Paso 2: Configurar Data Cloud y habilitar Tableau Next"
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/tableau-next/tableau_next_setup_guide_configure_data_cloud.md
canonical_url: https://help.tableau.com/current/tableau-next/es-es/tableau_next_setup_guide_configure_data_cloud.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7ab9e44024835d234a3668c45996a3e90fb53e3c90e7590e6519ade5abb58311
description: "Step 2 of Tableau Next setup: configure Data 360 and enable Tableau Next."
products:
  - Tableau Next
---
[Saltar al contenido principal](#main-content)

# Paso 2: Configurar Data Cloud y habilitar Tableau Next

> [!WARNING]
> 
> A partir del 14 de octubre de 2025, Data Cloud pasará a llamarse Data 360. Durante esta transición, es posible que vea referencias a Data Cloud en nuestra aplicación y documentación. Si bien el nombre es nuevo, la funcionalidad y el contenido permanecen sin cambios.

**¿Quién realiza este paso?** Administrador de Salesforce o usuarios con conjuntos de permisos de administrador de Tableau Next.

**Información sobre este paso:** Tableau Next utiliza Data 360 para alojar y administrar todos sus datos. Una vez habilitado y configurado, tanto Data 360 como Tableau Next necesitan que se otorguen sus conjuntos de permisos a los usuarios.

**Nota:** Este paso solo configura Data 360, no agrega ningún dato. Los datos son necesarios para usar Tableau Next y se agregan más adelante en esta guía.

## Habilitar Tableau Next en la configuración de Salesforce

**Por qué:** Este paso activa Tableau Next, que es necesario antes de poder agregar permisos, funcionalidades y datos de Tableau Next.

Cómo hacerlo

1. En el cuadro Búsqueda rápida de Configuración, escriba `Tableau Next` y seleccione Configuración de Tableau Next.
2. Active Tableau Next.
3. Desde Tableau Next, seleccione Administración desde la esquina inferior izquierda.
4. Haga clic en Configuración.
5. Active el botón de alternancia para Conectores beta.

Si Tableau Next ya está habilitado, es posible que alguien de su organización ya haya configurado Marketing Performance para Marketing Cloud.

## Asignar conjuntos de permisos de Data 360 y Tableau Next a los usuarios

**Por qué:** Los usuarios necesitan permisos tanto de Data 360 como de Tableau Next para acceder a los datos de Tableau Next. Los diferentes conjuntos de permisos de Tableau Next se asignan a un conjunto de permisos de Data 360 obligatorio y controlan lo que los usuarios pueden hacer en Tableau Next y Data 360. En este paso, asignará a los usuarios conjuntos de permisos de Tableau Next y Data 360.

Para obtener información sobre las licencias necesarias para estos conjuntos de permisos, consulte [Conjuntos de permisos y licencias de Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_permsets_licenses.htm&type=5).

<table style="width: 100%;border-top-left-radius: ;border-top-right-radius: ;border-bottom-right-radius: ;border-bottom-left-radius: ;" class="simple-table"><colgroup><col><col><col></colgroup><tbody><tr><td style="font-weight: bold;">Conjunto de permisos de <span class="mc-variable Variables.TableauNext variable">Tableau Next</span></td><td style="font-weight: bold;">Descripción del conjunto de permisos de <span class="mc-variable Variables.TableauNext variable">Tableau Next</span></td><td style="font-weight: bold;">Requisito de conjunto de permisos de Data 360</td></tr><tr><td>Administrador sin medir de Tableau</td><td>Permite el acceso a la configuración de <span class="mc-variable Variables.TableauNext variable">Tableau Next</span> y para editar las funcionalidades de <span class="mc-variable Variables.TableauNext variable">Tableau Next</span> en el entorno de producción. El acceso incluye cargas de trabajo de información analítica no medida y análisis agente.</td><td>Arquitecto de Data Cloud</td></tr><tr><td>Analista de la plataforma sin medir de Tableau</td><td>Permite editar las funcionalidades de <span class="mc-variable Variables.TableauNext variable">Tableau Next</span> en organizaciones de producción. El acceso incluye cargas de trabajo de información analítica no medida y análisis agente.</td><td>Arquitecto de Data Cloud</td></tr><tr><td>Analista de autoservicio sin medir de Tableau</td><td>Permite editar las funcionalidades de <span class="mc-variable Variables.TableauNext variable">Tableau Next</span> en organizaciones personales y concede acceso de solo lectura en organizaciones de producción. El acceso incluye cargas de trabajo de información analítica no medida y análisis agente.</td><td>Usuario de Data Cloud</td></tr><tr><td>Consumidor de autoservicio sin medir de Tableau</td><td>Permite el acceso de solo lectura a las funcionalidades de <span class="mc-variable Variables.TableauNext variable">Tableau Next</span>. El acceso incluye cargas de trabajo de información analítica no medida y análisis agente.</td><td>Usuario de Data Cloud</td></tr><tr><td>Consumidor de <span class="mc-variable Variables.TableauNext variable">Tableau Next</span> (sin medir)</td><td>El usuario puede ver dashboards, libros de trabajo y métricas de <span class="mc-variable Variables.TableauNext variable">Tableau Next</span>. El acceso incluye cargas de trabajo de información analítica no medida y análisis agente.</td><td>Usuario de Data Cloud</td></tr><tr><td>Administrador de <span class="mc-variable Variables.TableauNext variable">Tableau Next</span></td><td>El usuario puede configurar <span class="mc-variable Variables.TableauNext variable">Tableau Next</span> y asignar permisos de usuarios, y puede editar las funcionalidades de <span class="mc-variable Variables.TableauNext variable">Tableau Next</span> en el entorno de producción.</td><td>Arquitecto de Data Cloud</td></tr><tr><td>Analista de la plataforma de <span class="mc-variable Variables.TableauNext variable">Tableau Next</span></td><td>El usuario tiene acceso de edición a las funcionalidades de <span class="mc-variable Variables.TableauNext variable">Tableau Next</span> en el entorno de producción.</td><td>Arquitecto de Data Cloud</td></tr><tr><td>Analista de autoservicio de <span class="mc-variable Variables.TableauNext variable">Tableau Next</span></td><td>El usuario puede ver dashboards, libros de trabajo y métricas de <span class="mc-variable Variables.TableauNext variable">Tableau Next</span>.</td><td>Usuario de Data Cloud</td></tr><tr><td>Consumidor de <span class="mc-variable Variables.TableauNext variable">Tableau Next</span></td><td>El usuario puede ver dashboards, libros de trabajo y métricas de <span class="mc-variable Variables.TableauNext variable">Tableau Next</span>.</td><td>Usuario de Data Cloud</td></tr><tr><td>Consumidor limitado de <span class="mc-variable Variables.TableauNext variable">Tableau Next</span></td><td>El usuario tiene acceso de solo lectura a <span class="mc-variable Variables.TableauNext variable">Tableau Next</span> Intelligent Apps.</td><td>Usuario de Data Cloud</td></tr><tr><td>Aplicación incluida de <span class="mc-variable Variables.TableauNext variable">Tableau Next</span></td><td>. El usuario puede ver análisis de <span class="mc-variable Variables.TableauNext variable">Tableau Next</span> empaquetados.</td><td>Usuario de Data Cloud</td></tr></tbody></table>

Cómo hacerlo

Antes de asignar permisos, haga una lista de usuarios y utilice la tabla anterior para determinar qué conjunto de permisos de Tableau Next y el conjunto de permisos de Data Cloud correspondiente necesita cada usuario.

1. En Configuración, en el cuadro Búsqueda rápida, escriba `Users` y seleccione Usuarios.
2. Seleccione un usuario y haga clic en Asignaciones de conjuntos de permisos.
3. Haga clic en Editar asignaciones.
4. Seleccione un conjunto de permisos de Tableau Next para ese usuario de la tabla anterior.
5. Seleccione el conjunto de permisos Arquitecto de Data Cloud y haga clic en Agregar.
6. Seleccione el conjunto de permisos Administrador de Tableau Next o Tableau Next Administrador sin medir y haga clic en Agregar.
7. Guarde el trabajo.

Repita este paso para cada usuario de la lista.

### Añadir usuarios por conjunto de permisos

Si necesita asignar permisos a una gran cantidad de usuarios, puede agregar varios usuarios a un conjunto de permisos a la vez. Para ello, debe agrupar a los usuarios por los conjuntos de permisos que necesitan en Tableau Next y Data 360 y, a continuación, añadir esos usuarios a los conjuntos de permisos Analista de plataforma de Tableau Next y Arquitecto de Data Cloud.

1. En Configuración, en el cuadro Búsqueda rápida, escriba `Permission` y seleccione Conjuntos de permisos.
2. Seleccione el conjunto de permisos de Tableau Next adecuado.
3. Haga clic en Administrar asignaciones.
4. Haga clic en Añadir asignaciones.
5. Seleccione uno o más usuarios marcando la casilla junto a su nombre.
6. Haga clic en Asignar.
7. Vuelva a realizar estos pasos para los mismos usuarios, seleccionando el conjunto de permisos de Data Cloud adecuado.

## ¡Listo!

Enhorabuena. Ahora tiene Data Cloud y Tableau Next en su organización de Salesforce y usuarios con permisos de Data Cloud y Tableau Next. Agregará datos a Data Cloud en un paso posterior. Continúe con el siguiente paso para configurar las funcionalidades que hacen que Tableau Next sea una solución única en su especie.

_Continúe al_ [Paso 3: Habilitar la IA generativa](https://help.tableau.com/current/tableau-next/es-es/tableau_next_setup_guide_enable_gen_ai.htm)

## Recursos

- [Conjuntos de permisos de Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_userpermissions.htm&type=5)
- [Configuración de la fuente de datos en Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_connection_tasks.htm&type=5)
- [Conjuntos de permisos y licencias de Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_permsets_licenses.htm) y [Asignar a un usuario un conjunto de permisos de Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_assign_tableau_permset_to_users.htm&type=5)
- Vídeo: [Tableau Next Configuración de administración](https://salesforce.vidyard.com/watch/2uKhbtkYpmmxQ67zkZhGjV)