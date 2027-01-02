---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ae970f780c23afe9040f45296b086f1a9361a6d80d5e8809b276edb82ab68002
title: LinkedIn Sales Navigator (obsoleto)
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/pro/desktop/examples_linkedin_sales_navigator.md
canonical_url: https://help.tableau.com/current/pro/desktop/es-es/examples_linkedin_sales_navigator.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5d7c1537492a806192d274b2f9b4cbbcaaafbbf2d77e1c67c4c6aec04a472815
description: Connect Tableau to LinkedIn Sales Navigator and set up the data source (connector retiring).
products:
  - Tableau Desktop
  - Tableau Server
---
[Saltar al contenido principal](#main-content)

# LinkedIn Sales Navigator (obsoleto)

En este tema se describe cómo conectar Tableau a una base de datos de LinkedIn Sales Navigator y cómo configurar la fuente de datos.

> [!WARNING]
> 
> **Advertencia:** El conector de LinkedIn Sales Navigator se retirará en la versión 2026.3 (otoño de 2026). El conector quedó obsoleto a partir de la versión 2023.1. Puede usar el conector hasta que se retire. Una vez que se retira el conector, se elimina de la interfaz de usuario de Tableau y las fuentes de datos que usan el conector ya no funcionarán como se esperaba.

**Nota:** Microsoft ha limitado la API de LinkedIn Sales, lo que restringe nuestra capacidad para crear un conector de reemplazo. Para obtener más información, consulte esta documentación de Microsoft.

## Antes de empezar

Antes de empezar, consiga la dirección de correo electrónico o el número de teléfono y la contraseña asociados a la cuenta de LinkedIn Sales Navigator.

Necesita el plan Sales Navigator Enterprise y derechos de administrador o generación de informes. Tenga en cuenta que un usuario con derechos de generación de informes no ocupa un puesto de Sales Navigator en el contrato.

## Establecer la conexión y configurar la fuente de datos

1. Inicie Tableau y, en Conectar, seleccione LinkedIn Sales Navigator. Para obtener una lista completa de conexiones de datos, seleccione Más en A un servidor. A continuación, siga estos pasos:
    
    1. Seleccione Iniciar sesión para autenticarse en LinkedIn en su navegador predeterminado.
    2. Escriba su correo electrónico o número de teléfono y su contraseña para la cuenta de LinkedIn Sales Navigator.
    3. Seleccione Iniciar sesión.
    4. Cierre la ventana del navegador cuando se le indique.
    5. En el cuadro de diálogo Conexión con LinkedIn Sales Navigator, seleccione lo siguiente:
    
    - Contratos: Personalizados o todos
    - Intervalo de fechas: Relativo o fijo
    
    7. Seleccione Conectar.
        
        Si Tableau no puede establecer la conexión, compruebe que las credenciales sean correctas. Si sigue sin poder conectar, su equipo tiene problemas para acceder a LinkedIn. Póngase en contacto con el administrador de su red o base de datos.
2. En la página de la fuente de datos, haga lo siguiente:
    
    1. (Opcional) Seleccione el nombre predeterminado de la fuente de datos en la parte superior de la página y luego escriba un nombre único para su uso en Tableau. Por ejemplo, utilice una nomenclatura de fuente de datos que ayude a que los demás usuarios de la fuente de datos puedan deducir a qué fuente de datos deben conectarse.
    2. Seleccione una conexión estándar o cree su propia conexión personalizada.
        
        En Conexión estándar, puede seleccionar de una lista de selecciones predefinidas de tablas y uniones que representan escenarios comunes y casos de uso. O en Tabla, puede seleccionar una tabla o buscar una tabla por nombre.
    3. Arrastre la conexión estándar o tabla al lienzo y, a continuación, seleccione la pestaña de la hoja para iniciar el análisis.

## Usar aceleradores

Puede utilizar un acelerador para crear rápidamente diseños de dashboards informativos creados específicamente para las métricas clave del negocio en Tableau Desktop y Tableau Cloud. Para obtener más información, consulte [Usar aceleradores para visualizar datos rápidamente](https://help.tableau.com/current/pro/desktop/es-es/accelerators.htm).

## Las selecciones de rangos de fechas pueden afectar al rendimiento

Es tentador reunir la mayor cantidad de datos posible cuando se realiza un análisis. Tableau desconoce cuántos datos hay en un rango de fechas determinado hasta que recupera los datos. Por este motivo, primero debe restringir el rango de fechas y luego, una vez evaluado el rendimiento, ampliarlo.

## Actualizar los datos de LinkedIn Sales Navigator

Después de hacer clic en la pestaña de la hoja, Tableau importa los datos mediante la creación de una extracción. Tableau Desktop solo admite extracciones de LinkedIn Sales Navigator. Tenga en cuenta que el extracto inicial puede tardar algún tiempo.

Para efectuar una actualización, seleccione Datos > \[nombre de la fuente de datos\] > Extracción > Actualizar.