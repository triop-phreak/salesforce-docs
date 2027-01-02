---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e685a9b9cc1a08dbd0ca89cae902c7aa77e2271d7b3042471fe997d792e315e6
title: "Paso 8: Compartir sus hallazgos"
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/guides/get-started-tutorial/get-started-tutorial-share.md
canonical_url: https://help.tableau.com/current/guides/get-started-tutorial/es-es/get-started-tutorial-share.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 57ddb68e0aa25ae2a37a90f22d7b758d06a3a1f45fd575ae3fb2c671fb8060b1
description: "Tutorial step 8: share your findings using Tableau Public, Cloud, or Server."
---
[Saltar al contenido principal](#main-content)

# Paso 8: Compartir hallazgos

Ha trabajado mucho (y muy bien) para descubrir que Burlington (Carolina del Norte) necesita atención. Compartamos esta información con sus compañeros de equipo.

**Antes de continuar**, seleccione una opción de abajo:

- Si usted o su empresa no utilizan Tableau Cloud o Server, o si desea conocer una opción alternativa y gratuita para compartir información, vaya a [Utilizar Tableau Public](#Use_Tableau_Public).
    
    **Nota:** Si utiliza Tableau Desktop Free Edition y su empresa no permite publicar contenido en Tableau Public, debe activar Tableau Desktop con una licencia de pago antes de compartir o publicar su trabajo.
- Si usted o su empresa utilizan Tableau Cloud o Server, y está familiarizado con los permisos que se le asignan, vaya a [Utilizar Tableau Cloud o Tableau Server](#Use_Tableau_Server).

## Utilizar Tableau Public

Su historia fue un éxito. Va a publicarla en Tableau Public para que su equipo pueda verla en línea.

**Nota:** Cuando publica en Tableau Public, el acceso a estas vistas es público, como el nombre indica. Esto significa que comparte sus vistas y los datos subyacentes con cualquiera que tenga acceso a Internet. Cuando comparta información confidencial, considere la opción de utilizar [Tableau Server](http://www.tableau.com/es-es/products/server) o [Tableau Cloud](http://www.tableau.com/es-es/products/cloud-bi).

1. Seleccione **Servidor** > **Tableau Public** > **Guardar en Tableau Public**.
2. Escriba sus credenciales de Tableau Public en el cuadro de diálogo.
    
    ![La pantalla de inicio de sesión de Tableau Public](/tableau/current/es-es/guides/get-started-tutorial/es-es/Img/gs_Share7.png)
    
    Si no tiene un perfil público de Tableau, haga clic en **Crear uno ahora de forma gratuita** y siga las indicaciones.
3. Si ve este cuadro de diálogo, abra la página Fuente de datos. Después, en la esquina superior derecha, cambie el tipo de **conexión** de **En tiempo real** a **Extracción**.
    
    ![Un cuadro de diálogo Se requiere extracción de datos que dice "Se produjo un error al intentar guardar el libro de trabajo"](/tableau/current/es-es/guides/get-started-tutorial/es-es/Img/gs_Share10.png)
    
    Más información: ¿Por qué tuvo que crear un extracto? Y por cierto, ¿qué es un extracto?
    
    Tableau Public no admite conexiones de datos activos, por eso debe crear un extracto de datos antes de publicar.
    
    Los extractos de datos son subconjuntos guardados de una fuente de datos que puede utilizar para compartir una instantánea de los datos en el libro de trabajo, mejorar el rendimiento o aprovechar las funciones de Tableau que no están disponibles en los datos subyacentes.
    
    **Más información sobre trabajar con extractos** en la Biblioteca de aprendizaje (en el menú superior).
4. Por segunda (y última vez), seleccione **Servidor** > **Tableau Public** > **Guardar en Tableau Public**.
5. Cuando se abra el explorador, revise la historia incrustada. Tendrá este aspecto:
    
    ![Una visualización de elementos de bajo rendimiento en el sur que se carga en Tableau Public](/tableau/current/es-es/guides/get-started-tutorial/es-es/Img/gs_Share8.png)
6. Haga clic en **Editar detalles** para actualizar el título, agregar una descripción y mucho más.
7. Haga clic en **Guardar**.
    
    La historia se publica en la web.
8. Para compartirla con sus compañeros, haga clic en **Compartir** en la parte inferior de la visualización.  
    ![El cuadro de diálogo Compartir en Tableau Public](/tableau/current/es-es/guides/get-started-tutorial/es-es/Img/gs_Share9.png)
9. ¿Cómo desea compartir su historia?
    1. Incrustarla en un sitio web: Copie el **código de incrustación** y péguelo en el código HTML de su página Web.
    2. Enviar un enlace: Copie el **enlace** y envíelo a sus compañeros.
    3. Enviar un correo electrónico con el cliente de correo electrónico predeterminado haciendo clic en el icono de correo electrónico.
    4. Compartir en Twitter o Facebook haciendo clic en el icono correspondiente.

Después de completar estos pasos, [haga clic aquí](#Congrats,_you_did_it!) para saltar a la sección final del tutorial.

## Utilizar Tableau Cloud o Tableau Server

Su historia fue un éxito. Va a publicarla en Tableau Server para que su equipo pueda verla en línea.

### Publicar en Tableau Cloud o Tableau Server

1. Seleccione **Servidor** > **Publicar libro de trabajo** o haga clic en Compartir ![El icono Compartir](/tableau/current/es-es/guides/get-started-tutorial/es-es/Img/Share_Icon.png) en la barra de tareas.
2. Haga clic en **Tableau Cloud**, en **Conexión rápida**, para conectarse a Tableau Cloud, o escriba el nombre de la instancia de Tableau Server (o la dirección IP) a la que desea conectarse en el cuadro de diálogo y haga clic en Conectar.
    
    ![El cuadro de diálogo Compartir a través de Tableau Server o Tableau Cloud](/tableau/current/es-es/guides/get-started-tutorial/es-es/Img/gs_share1.png)
3. En el campo Nombre, escriba **Improve Profits in the South**.
4. Si lo desea, escriba una descripción como referencia, por ejemplo “Sugerencias para mejorar las ganancias en el sur”
5. En **Hojas**, haga clic en **Editar** y, a continuación, desmarque todas las hojas excepto **Mejorar las ganancias en el sur**.
    
    Más información: Compartir algo más que una historia.
    
    Si lo desea, puede compartir cada hoja del libro de trabajo con sus compañeros en Tableau Server. Sin embargo, puede interesarle considerar qué hojas le gustaría poner a disposición de sus compañeros.
    
    **Nota:** Puede que sus permisos varíen en función del administrador.
    
    **Más información sobre permisos de Tableau Server** en la Biblioteca de aprendizaje (en el menú superior).
6. Haga clic en **Publicar**.
    
    Tableau Server se abre en el navegador de Internet. Si se le solicita, escriba las credenciales de servidor.
    
    En el cuadro de diálogo Publicación completa puede ver si la historia está preparada para verla.
    
    ![El cuadro de diálogo Publicación completa](/tableau/current/es-es/guides/get-started-tutorial/es-es/Img/gs_share3.png)

¡Buen trabajo! Ha publicado correctamente la historia utilizando Tableau Server.

### Enviar un vínculo a su trabajo

Compartamos su trabajo con sus compañeros de equipo para que puedan interactuar con su historia en línea.

1. En Tableau Server, vaya a la historia Improve Profits in the South (Mejorar las ganancias en el sur) que ha publicado. Verá una pantalla como esta:
    
    ![La historia de Mejorar las ganancias en el Sur que se carga en Tableau Server](/tableau/current/es-es/guides/get-started-tutorial/es-es/Img/gs_Share5.png)
    
    _Si ha publicado hojas adicionales de su libro de trabajo, se enumerarán junto a Improve Profits in the South._
2. Haga clic en **Improve Profits in the South**.
3. Desde el menú, seleccione **Compartir**.
    
    ![El cuadro de diálogo Compartir](/tableau/current/es-es/guides/get-started-tutorial/es-es/Img/gs_Share4.png)
4. ¿Cómo desea compartir su historia?
    1. Insértela en un sitio web copiando el **código para insertar** y pegándolo en el código HTML de su página web.
    2. Envíe un enlace copiando el **enlace** y enviándoselo a sus compañeros.
    3. Envíe un correo electrónico con el cliente de correo electrónico predeterminado haciendo clic en el icono de correo electrónico.

## ¡Felicidades, lo ha logrado!

Ha utilizado Tableau Desktop para crear una vista de los datos de productos, representar en un mapa las ventas de productos y la rentabilidad por región, crear un dashboard relacionado con los hallazgos, contar una historia para presentarla y compartir los hallazgos en la web para que los miembros remotos del equipo puedan echar un vistazo.

**¡Es un experto en datos!**

¡Así se hace! Ha empezado a practicar correctamente con el método "Descubrimiento de datos" de Tableau:

- Formular una pregunta

- recopilar datos

- Estructurar los datos

- Explorar los datos

- Compartir hallazgos

Ese es el flujo básico de trabajo que debe seguir al trabajar en Tableau, aunque quizá observe que tiene que dedicar más tiempo que aquí a la revisión en cada fase. Por ejemplo, puede que tenga que revisar algo para ajustar la pregunta inicial de algo general (¿qué está pasando con las ventas?) a algo específico (¿qué ciudad de la región South está presentando ganancias negativas?).

Y puede que las revisiones le lleven hacia direcciones inesperadas. Eso es genial, y es lo que esperamos que ocurra: que descubra oportunidades nuevas que no había identificado al echar un vistazo a sus datos por primera vez.

Si tiene todo listo para empezar a trabajar con sus datos, adelante, es el momento de explorarlos en Tableau. Pero si primero desea obtener más información, eche un vistazo a la Biblioteca de aprendizaje.

Continuar con la [Biblioteca de aprendizaje](https://help.tableau.com/current/guides/get-started-tutorial/es-es/get-started-tutorial-next.htm).