---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9085359aa76cf2e03cc44ee5cfc1b85fbeba3948c5f4031801db70311277acc7
title: Solucionar problemas de estado de proceso incoherente
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server/trouble_inconsistent_process_status.md
canonical_url: https://help.tableau.com/current/server/es-es/trouble_inconsistent_process_status.htm
source_site: help.tableau.com
content_type: documentation
content_hash: da2f7b3feb18095fa77403a3061889d5f8ab19120007acefc51acc895dc2e661
description: Troubleshoot inconsistent process status caused by network interfaces.
---
[Saltar al contenido principal](#main-content)

# Solucionar problemas de estado de proceso incoherente

**Exención de responsabilidad:** este tema incluye información sobre un producto de terceros. La inclusión de esta información no supone un respaldo del proyecto, sino que se proporciona en atención a nuestros clientes. Tenga en cuenta que, aunque intentamos en la medida de lo posible que las referencias a contenido de terceros sean precisas y actualizadas, es posible que la información que proporcionamos aquí cambie sin previo aviso cuando se produzcan cambios en los productos de terceros.

Siga las sugerencias que se ofrecen para resolver problemas relacionados con el estado de proceso de Tableau Server. Para ver más pasos de solución de problemas en función del estado de proceso que se visualiza en la página Estado, consulte [Solución de problemas de los procesos del servidor](https://help.tableau.com/current/server/es-es/service_status_troubleshoot.htm).

## Problema

Cuando Tableau Server se encuentra configurado con varias tarjetas de red, la página Estados podría mostrar un estado de proceso incoherente o inexacto. Estas posibles incoherentes e inexactitudes pueden derivar en otras funciones, como el envío de alertas o notificaciones sin fiabilidad.

## Entorno

- Tableau Server 2021.2 y versiones posteriores
- Equipos con Tableau Server y varias tarjetas de red (NIC)

## Solución

Para resolver este problema, se puede desactivar la segunda NIC o bien seguir el procedimiento que se indica a continuación para asignar métricas a cada NIC presente en el equipo.

**Nota:** Este problema no se resolverá actualizando el DNS o utilizando enrutamiento local en el archivo etc\\hosts para apuntar a la dirección IP preferida sin llevar a cabo los siguientes pasos. Para obtener más información relacionada, consulte el artículo [Error de usuario de Tableau Server no encontrado y "DataServiceFailure" de forma intermitente en un entorno de varias interfaces de red (NIC)](https://kb.tableau.com/articles/issue/error-no-tableau-server-user-found-and-dataservicefailure-occur-intermittently-in-multiple-network-interfaces-nics-environment).

### Asignar métricas a cada interfaz de red

Una métrica es una forma de indicar el "coste" de utilizar una interfaz de red. Cuanto más alta es la métrica, más cara es de usar. En Windows, Métrica automática se encuentra activado de forma predeterminada, pero se pueden asignar métricas de forma manual a cada interfaz de red para indicar cuál de ellas se prefiere. Cuanto más bajo es el valor de una métrica, mayor es la preferencia por la interfaz.

Para configurar métricas de interfaz de red de forma manual:

1. En el Panel de control, haga clic en Red e Internet.
2. Haga clic en Centro de redes y recursos compartidos.
3. Haga clic en Cambiar configuración del adaptador.
4. Haga clic con el botón derecho en una interfaz de red y, después, haga clic en Propiedades.
5. Seleccione Protocolo de Internet versión 4(TCP/IPv4) y haga clic en Propiedades.
6. En la pestaña General, haga clic en Opciones avanzadas.
7. En la pestaña Configuración de IP, borre Métrica automática e introduzca la métrica que desee en el recuadro Métrica de la interfaz.
    
    La métrica indica el coste de utilizar la interfaz, por lo que debe dar a su interfaz preferida un valor inferior al de otras interfaces presentes en el equipo.

Repita el proceso con otras interfaces, dándoles métricas basadas en su preferencia. La interfaz que utilice Tableau Server debería ser la preferida y tener la métrica de valor más bajo. Por ejemplo, dé a la interfaz de red preferida una métrica de 5 y a la interfaz secundaria un valor de 10.

**Exención de responsabilidades:** aunque hacemos todo lo posible para garantizar que estos enlaces a sitios web externos sean precisos, actuales y relevantes, Tableau no puede asumir ninguna responsabilidad con respecto a la precisión o la actualización de las páginas mantenidas por provee Póngase en contacto con el sitio externo para obtener respuestas a preguntas en relación con su contenido.

Para obtener más información acerca de Windows y del uso de la función de métricas para rutas IP, consulte la siguiente documentación de Microsoft:

- [https://support.microsoft.com/es-es/kb/299540](https://support.microsoft.com/es-es/kb/299540)
- [https://technet.microsoft.com/es-es/library/cc771274.aspx](https://technet.microsoft.com/es-es/library/cc771274.aspx)