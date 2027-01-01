---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: 5d57ff55a891af93421b17a502ce62544aa3d0eb924fa91cbcb00294c535115c
title: Razonamiento híbrido con nueva secuencia de comandos Agentforce Builder y Agent
collection: architect
version: next
locale: es-mx
portal_url: https://docs.salesforce.com/architect/next/es-mx/fundamentals/guides/hybrid-reasoning-agentforce-builder-agent-script.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/es-mx/fundamentals/guide/hybrid-reasoning-agentforce-builder-agent-script.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: 14472aa79cd4107b054ce186dffbdc009aa294764ef5848c19f376934ed05171
products:
  - Fundamentos
  - Architect Site Content Repo
updated_at: 2026-05-01T00:00:00Z
---
# Introducción

_Nota: Los "temas" se cambiaron a "subagentes" en este artículo, según nuestras convenciones de nomenclatura de productos más recientes._

Es posible que cree un agente que tenga un buen desempeño en un entorno de prueba, solo para que siga rutas completamente diferentes al procesar el mismo flujo de trabajo dos veces. Esta limitación fundamental muestra cómo gestionaba la ejecución el modelo Agentforce anterior: cada decisión, desde la interpretación de la intención hasta la selección de acciones, se tomó en tiempo real por el LLM, sin ninguna ruta garantizada a través del flujo de trabajo.

Los LLM pueden producir resultados incoherentes en respuesta a entradas idénticas. Variaciones sutiles en contexto, solicitudes del sistema o generación de tokens son suficientes para enviar un agente por una ruta diferente. Para muchas interacciones, esta variabilidad es aceptable. Sin embargo, para flujos de trabajo de múltiples etapas que requieren capacidad de auditoría, reproducibilidad y trazabilidad, no lo es. Una aprobación de préstamo, una transferencia de inventario o un proceso de triaje de pacientes no pueden depender de un agente que razona su camino por los pasos de forma diferente cada vez.

El nuevo Agentforce Builder y la secuencia de comandos de agente solucionan este problema separando la ejecución determinista del razonamiento LLM. El modelo híbrido de Agentforce garantiza que el agente siga una estructura definida con precisión para cada ejecución de flujo de trabajo, mientras sigue utilizando el razonamiento LLM donde el juicio, la comprensión del lenguaje natural o la interpretación contextual son realmente necesarios.

## Limitaciones anteriores de Agentforce

En la versión anterior de Agentforce, un agente operaba como un bucle reactivo sencillo. Cada decisión, desde la interpretación de la intención hasta la selección de la siguiente acción, se tomó en tiempo real por el LLM basándose únicamente en la entrada más reciente del usuario. No había ninguna ruta de ejecución garantizada, ningún estado persistente y ningún mecanismo para aplicar una secuencia de pasos.

**No se pudieron garantizar las rutas de ejecución**

Como cada decisión dependía del razonamiento en tiempo real del LLM, variaciones menores en la entrada, la solicitud del sistema o la versión del modelo producían diferentes selecciones de acción en solicitudes idénticas. Esto hizo que el modelo anterior fuera difícil de probar rigurosamente: un flujo de trabajo que se pasara en la organización podría comportarse de forma diferente en producción, y no existía ninguna forma fiable de reproducir una ruta de ejecución específica para fines de depuración o auditoría.

**Cada interacción pagaba el costo LLM completo**

Incluso escenarios conversacionales sencillos requerían un mínimo de tres ciclos LLM: selección de subagente, selección de acción y generación de respuesta final. Tareas de múltiples pasos ampliadas a cinco o más ciclos. Para arquitectos que diseñan flujos de trabajo de gran volumen o sensibles a la latencia, esto no era solo un problema de desempeño. Significaba que no podía cortocircuitar el bucle de razonamiento para pasos que no requerían juicio, porque la arquitectura no tenía ningún mecanismo para distinguir entre los dos.

**La ejecución no determinista creó una brecha de auditoría**

En industrias reguladas, auditabilidad significa poder demostrar que se siguió un proceso específico de una forma específica para una transacción específica. Un modelo puramente no determinista no puede proporcionar esa garantía. Si la ruta de ejecución varía entre ejecuciones, el seguimiento de auditoría también varía, y "el agente decidió" no es una respuesta defendible en una revisión de cumplimiento.

**El Estado no sobrevivió a la plática**

Basarse en el procesamiento de un solo turno significaba que el agente no tenía memoria persistente de pasos anteriores. Si la plática se desviaba incluso ligeramente, el agente podía descartar el contexto capturado anteriormente y forzar al usuario a reiniciar. Para flujos de trabajo transaccionales de múltiples pasos, esto creó un techo de fiabilidad: Cuantos más pasos haya en el proceso, mayor será la probabilidad de pérdida de contexto antes de completarse.

**Los pasos completados no se recordaron**

Sin la gestión de estado, los agentes no tenían registro de qué pasos obligatorios ya había completado un usuario. Esto producía bucles impredecibles, donde un agente volvía a un paso que el usuario ya había finalizado. Más allá del impacto de la experiencia de usuario, esto creó un problema arquitectónico más profundo: diseñar un flujo de trabajo secuencial fiable era imposible porque el agente no podía aplicar la secuencia.

## Cómo funciona la nueva arquitectura Agentforce

El nuevo Agentforce, GA desde febrero de 2026, cambia del razonamiento LLM puramente probabilista a un modelo híbrido. En vez de enrutar cada decisión a través de LLM, separa la ejecución determinista del razonamiento LLM y permite a cada una gestionar solo lo que es adecuado para ella. Para dar cobertura a esto, Agentforce presentó dos herramientas de creación: Script de agente para desarrollo basado en código y Agentforce Studio, un entorno de construcción sin código.

**Agenteforce Builder**

Agentforce Builder es el entorno recomendado para el desarrollo de nuevos agentes. Está alojado en Agentforce Studio y sustituye la experiencia de configuración heredada, que permanece disponible pero ya no es la ruta de creación principal. En Builder, trabaja en una vista de lienzo visual o directamente en una vista de secuencia de comandos, modificando la secuencia de comandos de agente que define el comportamiento de su agente.

**Script de agente**

Script de agente es un lenguaje declarativo específico de dominio (DSL) que define todo acerca de cómo se comporta un agente: su configuración, lógica de negocio y solicitudes. Está estructurado como pares de clave-valor que pueden abarcar múltiples líneas o incluir subpropiedades anidadas, y está diseñado para ser legible sin requerir Knowledge de la arquitectura de gráficos subyacente.

Script de agente le permite expresar dos tipos de instrucciones fundamentalmente diferentes en el mismo agente: instrucciones de lógica determinista e instrucciones de solicitud. Las instrucciones de lógica determinista definen condiciones y secuencias de acciones que se ejecutan como código sin implicación de LLM. Las instrucciones de solicitud definen directrices de lenguaje natural que el LLM interpreta en tiempo de ejecución. El límite entre ambos es explícito y deliberado, y comprender dónde colocar ese límite es una de las decisiones de diseño principales que tomará al crear con el nuevo Agentforce.

**Lógica determinista en la práctica**

Cuando las instrucciones son deterministas, el agente sigue una ruta de ejecución definida independientemente de cómo el usuario formule su entrada. El siguiente ejemplo muestra un subagente que carga un tablero Inteligencia de clientes. Comprueba un Id. de cliente, obtiene datos de perfil, historial de pedidos y tickets de asistencia, luego calcula el valor de vida del cliente y el riesgo de abandono. Ninguno de estos pasos requiere razonamiento LLM.

Esta lógica llama a acciones en una secuencia fija cada vez que se cumplen ciertas condiciones.

```
instructions: ->
        # Ask for user_id if we don't have it
        if @variables.user_id=="":
           | Ask the user for customer ID to view personalized insights. Do not proceed until you have the customer ID.
             Use {!@actions.set_user_id} to update the user_id variable and set context.

        # Fetch customer data if we have user_id
        if @variables.user_id!="":
           run @actions.fetch_user_profile
              with user_id=@variables.user_id
              set @variables.user_profile = @outputs.profile
           # Chain additional data fetches
           run @actions.fetch_account_data
              with user_id=@variables.user_id
              set @variables.account_data = @outputs.account
           run @actions.fetch_order_history
              with user_id=@variables.user_id
              with limit=10
              set @variables.recent_orders = @outputs.orders
           run @actions.fetch_support_history
              with user_id=@variables.user_id
              set @variables.support_history = @outputs.tickets
           # Compute insights
           run @actions.calculate_customer_value
              with user_id=@variables.user_id
              with orders=@variables.recent_orders
              set @variables.customer_lifetime_value = @outputs.clv
              set @variables.loyalty_status = @outputs.loyalty_tier
           run @actions.assess_churn_risk
              with account=@variables.account_data
              with orders=@variables.recent_orders
              with support_tickets=@variables.support_history
              set @variables.churn_risk_score = @outputs.risk_score
           run @actions.generate_recommendations
              with profile=@variables.user_profile
              with clv=@variables.customer_lifetime_value
              with churn_risk=@variables.churn_risk_score
              set @variables.recommended_actions = @outputs.recommendations


```

**Solicitud de instrucciones y traspaso deliberado de LLM**

Donde la lógica determinista gestiona condiciones y secuencias que se pueden expresar como código, las instrucciones de solicitud gestionan todo lo que requiere juicio, interpretación o generación de lenguaje natural. Cuando el Motor de razonamiento de Atlas encuentra un nodo con instrucciones de solicitud, desencadena una llamada LLM. Cuando no lo hace, se ejecuta de forma determinista.

El siguiente ejemplo muestra un subagente para productos y servicios. Las instrucciones son una solicitud de varias líneas que indica al LLM cómo responder, cuándo buscar información y cómo gestionar la ambigüedad. Este es el patrón correcto cuando el intervalo de posibles entradas de usuario es demasiado amplio para anticipar con lógica condicional, o cuando la calidad de la respuesta depende de la capacidad del LLM para interpretar contexto y generar una respuesta natural.

Las instrucciones de solicitud en un nodo desencadenan la llamada LLM. Eso no es incidental: es el mecanismo por el que la secuencia de comandos de agente hace que el límite LLM sea explícito y aplicable, en vez de dejarlo para la inferencia en tiempo de ejecución.

Este subagente muestra lógica determinista y traspaso de LLM en acción.

```

   instructions:->
      | Answer the user's questions about products and services clearly and accurately.
        When the user asks about a specific product, use {!@actions.get_product_info}
        to look up current information.
        When answering:
        - Be specific and provide helpful details
        - If the question is unclear, ask for clarification
        - Stay focused on product-related subagents
        - Use {!@actions.get_product_info} to get accurate, up-to-date information
        Subagents you can help with:
        - Product features and specifications
        - Pricing and packages
        - Availability and delivery
        - Comparisons between products


```

**La canalización de ejecución de tres etapas**

Agentforce Builder y Script de agente son la capa de creación, pero Gráfico de agente y el Motor de razonamiento de Atlas ejecutan su agente. Por diseño, ninguno de estos componentes es directamente accesible para usted. La separación de la creación y la ejecución permite a la plataforma aplicar un comportamiento determinista independientemente de cómo se redactó la secuencia de comandos.

Las oportunidades en curso pasan por tres etapas.

1. **La redacción** es donde trabaja. Script de agente es legible y modificable en vista de lienzo o vista de Script en Agentforce Builder. Esta es la única capa con la que interactúa directamente.
2. **La compilación** es donde el compilador de Salesforce transforma su secuencia de comandos de agente en un gráfico de agente, un plan de ejecución serializado optimizado para la ejecución automática en vez de la capacidad de lectura humana. No depura en esta capa. La compilación produce una representación que el tiempo de ejecución puede atravesar de forma eficiente.
3. La **ejecución en tiempo** de ejecución es donde el Motor de razonamiento Atlas asume el mando. Lee el Gráfico de agente, lo atraviesa basándose en el estado de sesión actual y decide en cada nodo si ejecutar de forma determinista o invocar el LLM. El motor aplica explícitamente cláusulas de protección y enrutamiento condicional aquí, en vez de inferir.

**Gráfico de agente**

Gráfico de agente es la representación intermedia que se encuentra entre su secuencia de comandos legible por humanos y la ejecución en tiempo de ejecución real. Su estructura está optimizada para el equipo de estado que la consume, no para el arquitecto que creó la secuencia de comandos. Comprender que existe y lo que representa importa porque es el artefacto que el Motor de razonamiento utiliza para aplicar el plan de ejecución que define su secuencia de comandos.

**Motor de razonamiento del atlas**

El Motor de razonamiento de Atlas es un ejecutor de máquina de estado. En cada turno, atraviesa el Gráfico de agente basándose en el estado de la sesión, ejecuta nodos deterministas como código y desencadena llamadas LLM solo donde hay instrucciones de solicitud presentes. También aplica cláusulas de protección y gestiona el enrutamiento condicional. El Motor de razonamiento es donde el modelo de razonamiento híbrido está implementado actualmente; la secuencia de comandos define el límite y el motor lo respeta.

![Oportunidades en curso de ejecución de tres etapas que muestran Agentforce Builder, la compilación de secuencias de comandos de agente en gráfico de agente y la ejecución en tiempo de ejecución del Motor de razonamiento Atlas](https://architect.salesforce.com/ns-assets/hybrid-reasoning-pipeline.png)

## El límite LLM: donde finaliza el juicio y comienza el código

Gráfico de agente no es un contenedor LLM. Es un motor de razonamiento híbrido que separa la ejecución determinista del razonamiento probabilista. La regla de gobierno es sencilla: si puede expresar una decisión como código, debe escribirse como lógica. Si la decisión requiere juicio, interpretación o generación de lenguaje natural, el LLM debe gestionarla. Esta decisión de diseño es la opción arquitectónica más importante en el nuevo modelo Agentforce. El lugar donde recae el límite LLM afecta directamente al costo, la latencia, la capacidad de auditoría y la fiabilidad de su solución.

El Motor de razonamiento de Atlas evalúa cada turno de usuario entrante y lo enruta por una de dos rutas.

**Ruta A: ejecución determinista**

Esta ruta no tiene exposición LLM. Se comporta como código compilado en tiempo de ejecución. El Motor de razonamiento clasifica la intención del usuario y determina que una instrucción de lógica coincide, omitiendo el LLM completamente. La secuencia de comandos de agente compilada se ejecuta de arriba a abajo, con reglas if-else ejecutando incondicionalmente en cada turno. Las acciones de flujo, Apex o API se llaman con parámetros deterministas, sin ensamblaje de solicitudes o llamada de modelo implicada. El resultado vuelve a pasar por la capa Trust con registro de auditoría completo.

**Ruta B: Razonamiento LLM**

El Motor de razonamiento toma esta ruta cuando no puede resolver la intención utilizando instrucciones de lógica únicamente. Atraviesa el Gráfico de agente y evalúa cada nodo. Los nodos con instrucciones de solicitud desencadenan una llamada LLM. Los nodos sin ellos se ejecutan de forma determinista. La presencia de una instrucción de solicitud es el desencadenador y es explícita en la secuencia de comandos en vez de inferirse en tiempo de ejecución.

**Qué desencadena una llamada LLM**

Existen ocho puntos en el ciclo de vida de ejecución donde se invoca el LLM. La clasificación de subagente, o decidir qué subagente coincide con la solicitud del usuario, es una, aunque una ruta de cortocircuito puede omitir la llamada LLM completa cuando la clasificación es inequívoca. El razonamiento de agentes, donde el agente decide qué acción realizar a continuación, siempre pasa por el LLM. También lo hace la generación de respuestas, donde la respuesta final se ensambla desde una solicitud hidratada.

Los desencadenadores restantes son más operativos: validación de fundamentación confirma que el resultado está fundamentado en datos recuperados; simulación de acciones emula respuestas en el entorno Vista previa y Simular en vez de ejecutarse en vivo; generación de resultados estructurada gestiona casos donde la respuesta necesita ajustarse a un esquema definido; y formato de gestión de generación de indicadores de progreso y localización y mensajería transitoria donde no existe ningún valor predeterminado de autoría previa.

**Lo que permanece determinista**

Las transiciones de estado y recorrido de gráficos nunca implican el LLM. Los bloques de ciclo de vida de `before_reasoning` y `after_reasoning` se ejecutan de forma determinista siempre que contengan solo nodos de acción sin instrucciones de solicitud. Las matemáticas, la obtención de datos, la validación y la lógica condicional pertenecen al código. Cualquier acción que ejecute Flow, Apex o una API de REST permanece directamente en la ruta determinista. Cualquier nodo sin instrucciones de solicitud se ejecuta sin una llamada LLM.

Ser explícito sobre este límite con su equipo importa. Cada llamada LLM innecesaria agrega latencia, costo y variabilidad. Los arquitectos deben enviar lógica determinista de forma predeterminada, reservando el LLM para casos donde la tarea requiere realmente su capacidad de razonamiento.

Directrices de **diseño: Lógica de envío a código de forma predeterminada**

Utilice instrucciones de lógica de secuencia de comandos de agente al redactar instrucciones de solicitud que se podrían expresar como una condición, una asignación de variable o un filtro de acción. Cada llamada LLM innecesaria agrega latencia, costo y variabilidad.

La posición predeterminada debe ser determinista. Aísle cada comportamiento de agente que se pueda codificar como una regla y muévalo a Script de agente. Las tareas restantes que requieren síntesis de lenguaje natural, juicio contextual o interpretación compleja pertenecen a nodos que llevan solicitudes. Esa no es una limitación; es el límite funcionando según lo previsto. El LLM gestiona lo que es más adecuado y todo lo demás se ejecuta como código.

## El límite de análisis: `before_reasoning`, `reasoning` y `after_reasoning`

La unidad de ejecución principal en Script de agente no es el turno de usuario. Es el análisis: un único ciclo completo a través de los tres bloques de ciclo de vida de un subagente. El Motor de razonamiento de Atlas inicia un análisis cada vez que un subagente necesita procesar algo, lo que sucede en tres situaciones: en la primera entrada en el subagente, después de cada llamada de herramienta cuando una acción completa y devuelve un resultado, y en cada nuevo turno de usuario dentro del mismo subagente.

Comprender el límite del análisis es importante porque determina cuántas veces se ejecuta cada bloque y, por lo tanto, dónde puede y no puede basarse en una pieza de lógica concreta ejecutándose exactamente una vez.

Cada subagente define tres zonas de ejecución:

| Bloquear              | Cuando se ejecuta                                              | Participación de LLM               |
| ------------------ | --------------------------------------------------------- | ----------------------------- |
| `before_reasoning` | Al inicio de cada análisis, antes de que el LLM vea nada | Ninguna                          |
| `reasoning`        | Durante la resolución determinista, antes de cualquier llamada LLM   | Mixto                         |
| `after_reasoning`  | Después de que el razonamiento se complete y el LLM haya respondido       | Ninguna (con una advertencia crítica) |

Tanto `before_reasoning` como `after_reasoning` son totalmente deterministas. Ejecutan acciones, establecen variables y aplican lógica condicional sin implicar el LLM. Esto los convierte en los bloques fiables y de bajo costo en la secuencia de comandos.

**Cuándo utilizar `before_reasoning`**

`before_reasoning` se ejecuta al inicio de cada análisis sin excepción. Se ejecuta en la primera entrada en el subagente y de nuevo después de cada llamada de herramienta o nuevo cambio de usuario en ese subagente. Un `run @actions.X` en `before_reasoning` es código. A diferencia de una instrucción dentro de un bloque de solicitudes, que el LLM puede seguir o no, la `before_reasoning` se ejecuta incondicionalmente.

Utilice este bloque para la inicialización de sesiones: obtención de registros de contexto, establecimiento de variables de sesión desde Apex o Flow. También es donde pertenecen las comprobaciones de autenticación y asignación, porque desea que se verifiquen antes de que el LLM vea ninguna herramienta. La hidratación de contexto también se ajusta aquí: llamar a una acción de recuperación de datos de modo que el LLM reciba variables rellenadas previamente en vez de tener que solicitarlas. Cualquier variable de auditoría o contador que deba incrementarse en cada análisis debe establecerse aquí, porque la directiva de `set` en `before_reasoning` está garantizada de una forma que no lo está una instrucción de canalización.

Lo que no pertenece aquí es una lógica que solo debe ejecutarse una vez por sesión, ya que la `before_reasoning` se ejecuta en cada análisis, no solo en la primera entrada. Cualquier cosa que dependa de la entrada del usuario desde el turno actual tampoco pertenece aquí, porque esa entrada no se procesó aún. Y las transiciones nunca deben estar en `before_reasoning`: una instrucción `transition to` aquí se activará incondicionalmente en cada análisis y creará bucles.

Si necesita inicialización una vez por sesión, guárdela explícitamente:

```
before_reasoning:
   if @variables.sessionInitialized == False:
       run @actions.InitializeSession
       set @variables.sessionInitialized = True
```

Un turno de usuario puede desencadenar múltiples análisis: vez en la entrada, luego de nuevo después de cada llamada de herramienta. Esa función tiene tres consecuencias prácticas: Las acciones de inicialización en `before_reasoning` se ejecutarán más de una vez por turno de usuario en flujos de múltiples acciones, las variables de contador incrementadas aquí reflejarán el conteo de análisis, no el conteo de turnos y las acciones con efectos secundarios, llamadas de API externas o escrituras de registros no deben vivir en `before_reasoning` a menos que la reejecución en cada análisis sea explícitamente aceptable.

`before_reasoning` no es un constructor. Es una comprobación previa al vuelo que se ejecuta con cada análisis. Diseñe en consecuencia.

**Cuándo utilizar `after_reasoning`**

La `after_reasoning` se ejecuta una vez finalizado el bucle de razonamiento, después de que el LLM haya respondido y se hayan capturado los resultados de la acción. Aquí es donde pertenecen las comprobaciones deterministas posteriores a la acción: evaluación de resultados de acciones y bifurcación basándose en resultados. Las transiciones deterministas, o pasar al siguiente subagente basándose en estado variable en vez de juicio LLM, se sientan aquí. También lo hace la limpieza de variables antes del siguiente turno, y la secuenciación de orquestación cuando necesita encadenar subagentes en un orden predecible sin una decisión de enrutamiento LLM.

Trate a `after_reasoning` como la capa de barrera de protección. Es donde aplica reglas de negocio y gestión de estado después de que el LLM haya realizado su trabajo, garantizando que los flujos de procesos críticos permanecen predecibles independientemente de lo que generó el LLM.

**Utilizar `is_displayable: True` sabiamente**

Cada arquitecto que diseña flujos de orquestación necesita comprender este comportamiento de plataforma. Cuando se establece la `is_displayable: True` en una acción, la plataforma sale del bucle de razonamiento en cuanto el LLM decide aflorar ese resultado. Esa salida se produce de inmediato, lo que significa que `after_reasoning` nunca se ejecuta.

Este es un comportamiento de plataforma conocido, pero tiene una consecuencia directa para la orquestación: cualquier lógica que haya colocado en `after_reasoning` se omitirá cuando una acción visualizable forme parte del flujo.

La respuesta es sencilla. Mueva la lógica que **debe ejecutarse** de forma fiable en el bloque de `before_reasoning` del subagente posterior en vez del bloque de `after_reasoning` del actual.

Directrices de **diseño: dónde colocar la lógica de** inicialización

Decidir dónde colocar la lógica es consecuencia al diseñar un subagente. Este marco de trabajo cubre los escenarios más comunes:

| Escenario                                                                        | Dónde ponerlo                                           |
| ------------------------------------------------------------------------------- | --------------------------------------------------------- |
| Debe ejecutarse antes de que el LLM vea cualquier contexto                                        | `before_reasoning`                                        |
| Ejecuta cada análisis, incluyendo el reingreso en nuevos turnos de usuario                          | `before_reasoning`                                        |
| Depende del resultado de la acción de este turno                                         | Bloque de `if` condicional en `reasoning`                     |
| Requiere una transición de subagente determinista basada en el resultado                     | `after_reasoning` (pero vea la advertencia de `is_displayable` a continuación) |
| Requiere lógica de orquestación cuando la acción descendente utiliza `is_displayable: True` | `before_reasoning` del siguiente subagente                   |
| Utiliza lógica que requiere juicio o contexto de usuario                               | `reasoning` con instrucciones de solicitud                      |

El principio subyacente es sencillo. Cuando escribe una instrucción de solicitud indicando al LLM que "ejecute siempre" una acción, esa es una sugerencia. El LLM puede seguirlo o no dependiendo del contexto. Cuando coloca una directiva de `run` en `before_reasoning`, eso es código. Se ejecuta en cada análisis sin excepción.

## Poner acciones a disposición de los LLM de forma condicional

La disponibilidad de acciones condicionales es el mecanismo por el que Script de agente expone u oculta acciones del LLM basándose en el estado de la variable de tiempo de ejecución. Cuando la condición de `available when` se evalúa como `false`, la acción se elimina de la lista de herramientas presentada al LLM completamente. Cualquier valor falso, incluyendo `None`, `False`, `0` o una cadena vacía, suprime la acción.

Esta no es una instrucción de solicitud que indica al LLM "no llame a esto aún", es una puerta a nivel de plataforma dura. El LLM no puede llamar a una acción a la que no puede acceder.

```
actions:
   execute_transfer: @actions.execute_transfer
       available when @variables.validation_passed
       with from_account=@variables.source_account
       with to_account=@variables.destination_account
       with amount=@variables.transfer_amount
```

En este ejemplo, la `execute_transfer` es invisible para el LLM hasta que `validation_passed` evalúa como `true`. La puerta se aplica por la plataforma, no por instrucciones.

Directrices de **diseño: nunca permitir que el LLM establezca la variable de** puerta

Proporcione a cada variable de una cláusula de `available when` una ruta de código determinista que establezca la variable antes de que se ejecute la acción asociada. Utilice `before_reasoning` o un bloque de `run` y `set` determinista `reasoning` mantener la variable en un estado conocido. Si se basa en el LLM para establecer la variable de puerta, volvió a introducir la variabilidad para la que se diseñó la puerta. Dependiendo de la plática, el LLM puede establecerla o no, lo que significa que la puerta puede abrirse o no.

**Problema del bucle de acción**

Un bucle de acción se produce cuando el LLM llama a la misma acción repetidamente sin alcanzar nunca un estado terminal. Se produce cuando dos condiciones son verdaderas simultáneamente: la condición de `available when` permanece satisfecha después de ejecutar la acción y las instrucciones de razonamiento no indican explícitamente al LLM que deje de llamarla.

La plataforma no suprime automáticamente una acción después de llamarla. Si la puerta permanece abierta y las instrucciones de razonamiento son ambiguas, el LLM llama a la misma acción en cada análisis indefinidamente.

Considere `available when @variables.interest != ""` como un ejemplo. Si la acción se ejecuta pero la variable de interés no está vacía, la puerta permanece abierta en el siguiente análisis. El LLM ve la acción como disponible, no tiene instrucciones que le indiquen detenerse y la llama de nuevo.

Existen dos formas fiables de romper el bucle. La primera es establecer la variable de puerta en un estado cerrado como parte de la lógica posterior a la ejecución de la acción, de modo que `available when` evalúe a `false` en el siguiente análisis. La segunda es utilizar un `has_run` booleano separado que cierra la puerta tras la primera ejecución. Ambos enfoques dan a la puerta un estado cerrado determinista, que es la condición que necesita la plataforma para suprimir la acción.

## Hacer que una transferencia bancaria agente sea determinante

Una transferencia bancaria es una lente útil para comprender cómo funcionan estos patrones juntos en la práctica. El flujo de trabajo tiene un aspecto sencillo desde fuera: mover dinero de una cuenta a otra. La implementación requiere múltiples pasos complejos. Antes de que se ejecute la transferencia, el agente debe recopilar detalles de cuenta, validar el importe, comprobar los límites de transferencia, confirmar el saldo disponible y solo a continuación exponer la acción de transferencia. Cada paso depende de los pasos anteriores. Ninguno de ellos debe dejarse a juicio de LLM.

<img src="https://architect.salesforce.com/ns-assets/hybrid-reasoning-bank-transfer-flow.png" alt="Flujo de trabajo de transferencia bancaria mostrando pasos de validación, cláusulas de protección y flujo de ejecución determinista" style="width:75%;margin-top:1rem;margin-bottom:1rem;" />

**Recopilar y validar entradas**

El primer subagente recopila la cuenta de origen, la cuenta de destino y el importe de transferencia del usuario. No continuará hasta que los tres estén presentes y sean válidos. La secuencia de comandos de agente comprueba cada campo en secuencia: si falta la cuenta de origen, pregunta. Si falta el destino, pregunta. Si el importe es cero o negativo, pregunta. La variable `validation_passed` solo se establece en `true` después de que se hayan borrado todas las comprobaciones.

La siguiente secuencia de comandos muestra esto en la práctica. Tenga en cuenta que `validation_passed` está establecido explícitamente como `false` en cada punto de fallo y que se indica al LLM que no continúe. Las comprobaciones deterministas se ejecutan incondicionalmente, mientras que las instrucciones de solicitud gestionan la respuesta de cara al usuario.

```
instructions:->
        | Always ensure to request the following data from the user, and to store it using {!@actions.store_details}
           - source account number
           - destination account number
           - amount to transfer
            Only after you have all the data, you can proceed with the next steps.

        if not @variables.source_account:
            set @variables.validation_information = "Missing source account"
            set @variables.validation_passed = False
            | You need the source account number before proceeding.
              Ask the customer for the source account number.
        else:
            set @variables.validation_passed = True
        if @variables.source_account and not @variables.destination_account:
           set @variables.validation_information = "Missing destination account"
           set @variables.validation_passed = False
           | You need the destination account number before proceeding.
              Ask the customer for the destination account number.
        else:
           set @variables.validation_passed = True
        if not @variables.source_account or not @variables.destination_account:
            | Do NOT proceed with the transfer yet.
        if @variables.transfer_amount <= 0:
            set @variables.validation_information = "Invalid transfer amount"
            set @variables.validation_passed = False
            | The transfer amount must be greater than zero. Ask the customer
              how much they want to transfer.
              Do NOT proceed with the transfer yet.
        else:
           set @variables.validation_passed = True


```

**Aplicar reglas de negocio**

Después de que el agente valide entradas, comprueba si el importe de transferencia supera el límite de transferencia configurado. Aquí es donde las reglas de negocio se convierten en código en vez de instrucciones. El límite no es algo sobre lo que el LLM razona; es un umbral estricto definido en la secuencia de comandos y comprobado de forma determinista en cada análisis.

Si el importe supera el límite, el `validation_passed` se vuelve a establecer en `false` y el LLM presenta al usuario tres opciones: transfiera el importe máximo permitido, divida en múltiples transferencias o haga contacto con el servicio de asistencia para límites superiores. El agente no puede continuar hasta que el usuario resuelva la excepción. Observe cómo la instrucción prompt aquí está haciendo exactamente lo que el razonamiento LLM es adecuado para: presentando opciones conversacionalmente y gestionando la respuesta del usuario. La regla de negocio en sí es determinista, pero la plática en torno a ella no.

La siguiente secuencia de comandos muestra cómo funciona la comprobación de límites. La condición determinista evalúa el importe de transferencia con respecto a la variable límite, establece `validation_passed` en `false` si se supera el umbral y delega en una instrucción prompt para gestionar la respuesta de cara al usuario.

```
instructions:->
   if @variables.transfer_amount > @variables.transfer_limit:
      set @variables.validation_information = "Amount exceeds transfer limit"
      set @variables.validation_passed = False
      | ⚠️ STOP: The requested amount (${!@variables.transfer_amount}) exceeds
        the maximum transfer limit of ${!@variables.transfer_limit}.
        Inform the customer and ask if they'd like to:
        1. Transfer the maximum allowed amount (${!@variables.transfer_limit})
        2. Split into multiple transfers
        3. Contact support for higher limits
        Do NOT proceed with the transfer.

```

**Aplicar cláusulas de protección**

Con las comprobaciones de importe y límite completadas, el agente obtiene el saldo de la cuenta de origen y confirma que hay fondos suficientes disponibles. Las cláusulas de protección evitan que el agente intente operaciones cuando no se cumplen las condiciones previas. A diferencia de una instrucción de solicitud que indica al LLM que compruebe el balance, una cláusula de protección en Script de agente hace que la comprobación sea incondicional. El LLM no decide si ejecutarlo.

Si el balance es insuficiente, el agente calcula la carencia y presenta al usuario una alternativa concreta. El `validation_passed` se establece en `false` hasta que pase esta comprobación, lo que significa que la acción de transferencia permanece activada.

La siguiente secuencia de comandos muestra una llamada de acción determinista que obtiene el balance, seguida de una comprobación condicional que lo evalúa. La obtención solo se ejecuta si el saldo no se recuperó aún, evitando llamadas de API redundantes en análisis posteriores.

```
instructions:->
   # Fetch balance if needed
   if @variables.source_account and not @variables.source_balance:
      run @actions.get_account_balance
         with account_number = @variables.source_account
         set @variables.source_balance = @outputs.balance

   # Validate sufficient funds
   if @variables.source_balance < @variables.transfer_amount:
      set @variables.validation_information = "Insufficient funds"
      set @variables.validation_passed = False
      | ⚠️ STOP: Insufficient funds in the source account.
        - Available balance: ${!@variables.source_balance}
        - Requested transfer: ${!@variables.transfer_amount}
        - Shortfall: ${!@variables.transfer_amount-@variables.source_balance}
        Ask if they'd like to transfer a smaller amount.
        Do NOT proceed with the transfer.

```

**Aflorar errores claramente**

Las cláusulas Guard establecen el estado. Los mensajes de error lo comunican. Cuando `validation_passed` es `false`, el agente necesita proporcionar al usuario suficiente información para resolver el problema sin reiniciar. Los mensajes de error vagos crean fricción; los estructurados cierran el bucle más rápido.

La siguiente secuencia de comandos muestra el mensaje de error de fondos insuficientes en la práctica. No solo indica al usuario que falló la transferencia. Muestra el balance disponible, el importe solicitado, el déficit calculado y ofrece un siguiente paso concreto, todo ello ensamblado a partir de variables de sesión en vez de generado por el LLM.

```
| ⚠️ STOP: Insufficient funds.
  - Available: ${!@variables.source_balance}
  - Requested: ${!@variables.transfer_amount}
  - Short by: ${!@variables.transfer_amount - @variables.source_balance}
  Would you like to transfer ${!@variables.source_balance} instead?
```

El cálculo de carencias se produce en la secuencia de comandos, no en el LLM. La alternativa sugerida, transferir el balance disponible, se deriva de forma determinista del estado de la sesión. La función del LLM aquí es puramente presentacional: entrega un mensaje que la secuencia de comandos ya ha estructurado.

**Puerta de la acción de transferencia**

Cada comprobación de validación en los pasos anteriores establece o borra la misma variable: `validation_passed`. Esa variable está ahora haciendo su trabajo más importante. La acción `execute_transfer` está disponible condicionalmente, lo que significa que solo aparece en la lista de herramientas del LLM cuando `validation_passed` es `true`. Hasta que se supere cada comprobación anterior y se establezca esa variable, la acción no existe desde la perspectiva del LLM.

Este es el patrón de la sección de puerta anterior aplicada a un flujo de trabajo de producción. La acción de transferencia no está oculta por una instrucción prompt. Está oculto por la plataforma. Ninguna cantidad de presión conversacional o fraseo ambiguo puede hacer que el LLM la invoque antes de que se cumplan las condiciones previas.

La siguiente secuencia de comandos muestra cómo está configurada la puerta. La cláusula `available when` hace referencia a `validation_passed` directamente, y los parámetros de acción están vinculados a las variables de sesión recopiladas y validadas en los pasos anteriores.

```
actions:
   execute_transfer: @actions.execute_transfer
      available when @variables.validation_passed
      with from_account=@variables.source_account
      with to_account=@variables.destination_account
      with amount=@variables.transfer_amount
```

Los tres parámetros, `from_account`, `to_account` y `amount`, se pasan de forma determinista desde variables de sesión. Cuando esta acción esté disponible, se validará cada valor. El LLM no está reuniendo los parámetros desde contexto de plática; los está leyendo desde el estado.

**Seguimiento del estado en todo el flujo de trabajo**

Los patrones de las secciones anteriores solo funcionan porque el estado de la sesión persiste en todo el flujo de trabajo. Los números de cuenta capturados en el primer paso están disponibles en el cuarto. Los resultados de validación se establecen en una acción de puerta de comprobación en otra. La plática puede desviarse, el usuario puede formular preguntas de seguimiento y el agente aún sabrá exactamente dónde está en el proceso.

El siguiente bloque de variables muestra el estado de sesión completo para este flujo de trabajo. Cada variable tiene un tipo definido, un valor predeterminado y una descripción. Dos variables gestionan la mayor parte del trabajo de orquestación: `validation_passed` controla la disponibilidad de acciones en cada puerta, y `validation_information` lleva contexto legible acerca de por qué falló una comprobación, que el LLM puede aflorar para el usuario sin necesidad de razonar acerca del estado subyacente.

```
variables:
   source_account: mutable string = ""
      description: "Account to transfer from"

   destination_account: mutable string = ""
      description: "Account to transfer to"

   transfer_amount: mutable number = 0
      description: "Amount to transfer"

   source_balance: mutable number = 0
      description: "Balance of source account"

   transfer_limit: mutable number = 10000
      description: "Maximum allowed transfer amount"

   validation_passed: mutable boolean = False
      description: "Whether all validations passed"

   validation_information: mutable string = ""
      description: "Human readable validation information"

```

Cada variable comienza en un estado predeterminado conocido. Las cadenas toman como valor predeterminado vacío, los números cero y el `validation_passed` booleano `false`. Esto significa que la puerta está cerrada de forma predeterminada. El flujo de trabajo debe ganarse activamente el derecho a continuar en cada paso, en vez de comenzar con la puerta abierta y depender de comprobaciones para cerrarla.

## Cuándo utilizar la lógica determinista

El ejemplo de transferencia bancaria ilustra dónde la lógica determinista es la herramienta correcta, pero no siempre es la mejor opción. Comprender el límite es tan importante como comprender los patrones.

La lógica determinista es la opción correcta cuando el flujo de trabajo requiere una secuencia de ejecución garantizada, cuando los errores tienen consecuencias significativas, cuando el proceso necesita producir un seguimiento de auditoría reproducible o cuando las reglas de negocio están suficientemente bien definidas para expresarse como condiciones y umbrales. Los flujos de trabajo de finanzas, cuidados sanitarios y seguros generalmente recaen en esta categoría.

El razonamiento LLM puro sin restricciones deterministas estrictas tiene más sentido cuando el valor de la interacción reside en la flexibilidad en vez de la precisión. El servicio de atención al cliente abierto, los productos en fase inicial donde los procesos de negocio aún están evolucionando y las consultas informativas de bajo riesgo son todos casos donde la variabilidad del razonamiento LLM es una función, no un problema.

En la práctica, la mayoría de los agentes de producción necesitan ambos. La decisión de dónde recae el límite no es una opción binaria entre determinista y probabilista; es una decisión de diseño que toma a nivel de nodo para cada parte del flujo de trabajo de su agente.

| Utilizar lógica determinista para                 | Utilizar razonamiento LLM para                               |
| ------------------------------------------- | --------------------------------------------------- |
| Validación y desinfección de entrada           | Comprensión del lenguaje natural y detección de intenciones |
| Aplicación de reglas de negocio                   | Generación de respuestas conversacionales y empáticas     |
| Orquestación de procesos secuenciales            | Gestión de entradas ambiguas o inesperadas             |
| Gestión de estado y conservación de contexto   | Proporcionar explicaciones y aclaraciones           |
| Cláusulas de protección que evitan operaciones no válidas | Adaptación del tono y la mensajería al contexto de usuario         |

**El límite es la decisión de diseño**

El ejemplo de transferencia bancaria es una ilustración de una filosofía de diseño: que el límite entre la ejecución determinista y el razonamiento LLM es la decisión arquitectónica más importante que toma al crear un agente de producción.

Coloque un límite demasiado rígido y terminará con un agente rígido, caro de mantener e incapaz de gestionar la variación natural de pláticas reales. Hacer mal el límite en la otra dirección crea un agente que es flexible pero impredecible, tiene un buen desempeño en las pruebas pero se comporta de forma diferente en la producción y no puede producir un seguimiento de auditoría fiable o confiar en una transacción de alto riesgo.

El nuevo modelo Agentforce le proporciona las herramientas para colocar ese límite deliberadamente. Script de agente le permite expresar instrucciones de solicitud y lógica determinista en el mismo archivo, con una sintaxis explícita para hacer visible el límite. El Motor de razonamiento de Atlas aplica la lógica y solicita en tiempo de ejecución. Los bloques `before_reasoning` y `after_reasoning` le proporcionan zonas de ejecución garantizadas en cualquier lado de la llamada LLM. La disponibilidad de acciones condicionales garantiza que el LLM solo pueda actuar cuando se cumplan las condiciones previas.

Ninguna de estas funciones está aislada. Trabajan juntos para crear una arquitectura coherente para agentes de creación en la que las empresas pueden Trust con flujos de trabajo de misión crítica. El modelo de razonamiento híbrido reconoce que el determinismo y la flexibilidad tienen funciones en su arquitectura; es el trabajo del arquitecto decidir con precisión dónde se aplica cada uno.

## Referencias

[Recetas de secuencias de comandos de agentes](https://developer.salesforce.com/sample-apps/agent-script-recipes)

[Guía del desarrollador Agentforce](https://developer.salesforce.com/docs/ai/agentforce/guide/agent-script.html)

Gráfico de agente [de Agentforce: Hacia el determinismo guiado con razonamiento híbrido](https://engineering.salesforce.com/agentforces-agent-graph-toward-guided-determinism-with-hybrid-reasoning/)

## Acerca de los autores

Gulal Kumar es Arquitecto de Ingeniería de Software en Salesforce con más de 20 años de experiencia. Su experiencia abarca la IA, la integración, las API y la arquitectura de negocio, con un enfoque en impulsar la transformación de negocio a través de soluciones de IA seguras, resilientes e innovadoras. Conecte con él en [LinkedIn](https://www.linkedin.com/in/gulal/).

Miriam McCabe es Directora Senior y líder del equipo de Arquitecto Evangelismo. Su trabajo se centra en permitir a la comunidad de arquitectos de Salesforce global liderar la era de los agentes a través de contenido profundamente técnico, programación en vivo e implicación de la comunidad. Síguela en [LinkedIn](https://www.linkedin.com/in/miriammccabe/).
