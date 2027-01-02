---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d7b3a7b93cdbf8635d1d71d469e7f0a6300e5663e59e5ec8137047c8808fddf1
title: Información sobre la detección de tipos de campo y mejoras de nomenclatura
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/data_clean_adm.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/data_clean_adm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0648278985cce3209f4879635912d8e209b0d4d5fb4e657aad5557d7f61b0378
description: Understand how Tableau detects field types and improves field names automatically.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Saltar al contenido principal](#main-content)

# Información sobre la detección de tipos de campo y mejoras de nomenclatura

Tableau utiliza un conjunto de patrones utilizados con frecuencia para detectar y transformar los datos para que le resulte más fácil interactuar con ellos. Por ejemplo, cuando trabaja con campos en el panel Datos, Tableau toma los datos de la fuente de datos, detecta el tipo y los divide en dimensiones y medidas.

> [!TIP]
> 
> **Nota:** Tableau nunca cambia los datos subyacentes.

Tableau también puede detectar campos que deben tratarse como dimensiones y cambiar nombres de campos para que sean más claros. Estas mejoras solo se ven cuando los nombres de los campos, que proceden de los encabezados de columna de la fuente de datos, cumplen los patrones o las condiciones que se describen a continuación.

## Nuevos campos añadidos a los datos subyacentes

Si añade nuevos campos a los datos subyacentes y, a continuación, actualiza la fuente de datos en Tableau, los campos recién añadidos conservarán los nombres originales de la base de datos. Si desea que Tableau cambie el nombre de esos campos automáticamente, deberá crear una nueva conexión con esa misma fuente de datos.

Si prefiere mantener los tipos y los nombres de los campos de los datos subyacentes, consulte la sección [Deshacer los cambios efectuados por Tableau](#Revert), situada en la parte inferior de este artículo.

## Campos tratados como una dimensión

Los nombres de campos que contienen determinadas palabras clave se tratan como dimensiones, aunque los valores de dichos campos sean numéricos.

### Palabras clave Code, Key e ID

Los nombres de campo que contienen las siguientes palabras clave y cumplen las condiciones enumeradas se tratan como dimensiones en lugar de como medidas.

**Condiciones:**

- Que contengan las palabras clave Code, ID o Key.
- Que las palabras clave estén separadas del otro texto del nombre de campo por caracteres que no sean letras, que estén en mayúscula o que la primera letra esté en mayúscula en un nombre de campo que tenga mayúsculas y minúsculas mezcladas.
- Las palabras clave se encuentran al inicio o al final del nombre de campo, con caracteres iniciales o finales que no son letras. En chino, japonés y coreano, la palabra clave debe estar al final del nombre de campo.

| Idioma | Palabras clave |
| --- | --- |
| Inglés (Reino Unido y EE. UU.) | Code, Id, Key |
| Chino (simplificado) | 代码, ID, 键 |
| Chino (tradicional) | 代碼, ID, 金鑰 |
| Holandés | Code, ID, Sleutel |
| Francés (Canadá y Francia) | Code, ID, Clé |
| Alemán | Code, ID, Schlüssel |
| Italiano | Codice, ID, Chiave |
| Japonés | コード, ID, キー |
| Coreano | 코드, ID, 키 |
| Portugués | Código, ID, Chave |
| Español | Código, ID, Clave |
| Sueco | Kod, ID, NPh eyckel |
| Thai | รหัส, ID, คีย์ |

### Palabras clave Number, Num y Nbr

Los nombres de campo que terminan con Number, Num o Nbr se tratan como dimensiones en lugar de como una medida. Por ejemplo, “Record Number” se trata como una dimensión, pero “Number of Records” no. Además, el nombre de campo en coreano debe tener cuatro o menos caracteres.

| Idioma | Palabras clave |
| --- | --- |
| Inglés (Reino Unido y EE. UU.) | Number, Num, Nbr |
| Chino (simplificado) | 数字 |
| Chino (tradicional) | 數字 |
| Holandés | Nummer, nr. |
| Francés (Canadá y Francia) | Nombre |
| Alemán | Nr, Nummer |
| Italiano | Numero, N° |
| Japonés | 数値 |
| Coreano | 숫자 |
| Portugués | Número |
| Español | Número |
| Sueco | Nummer |
| Thai | ตัวเลข |

### Palabras clave relacionadas con fechas

Los nombres de campo que contienen palabras clave que se reconocen como partes de fecha se tratan como dimensiones. Estos nombres de campo solo pueden contener otra palabra no relacionada con fechas para cumplir el requisito. Por ejemplo, “Fiscal Year” se trata como una dimensión, pero “Fiscal Year Information” no. Además, los nombres de campo en chino deben tener cuatro o menos caracteres y no pueden incluir dígitos. Los nombres de campo en japonés y coreano deben tener menos de cuatro caracteres.

<table style="mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 50%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 50%;"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Idioma</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">Palabras clave</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Inglés (Reino Unido y EE.&nbsp;UU.)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Year, Yr, Day, Day of Week, Week, Wk, Month, Quarter, Qtr, FY</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Chino (simplificado)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">年, 天, 周中某天, 周, 月, 季度, 会计年度</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Chino (tradicional)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">年, 天, 週中某天, 週, 月, 季, 會計年度</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Holandés</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Jaar, Jr, Dag, Dag Van De Week, Week, Wk, Maand, Kwartaal, Q,</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Francés (Canadá y Francia)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Année, Jour, Jour de la Semaine, Semaine, Mois, Trimestre, AF</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Alemán</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Jahr, Tag, Wochentag, Woche, Monat, Quartal, GJ</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Italiano</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Anno, Giorno, Giorno della Settimana, Settimana, Sett, Mese, Trimestre, Trim, AF</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Japonés</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">年, 日, 曜日, 週, 月, 四半期, 年度</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Coreano</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">년, 일, 요일, 주, 월, 분기, 회계 연도</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Portugués</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Ano, Dia, Dia da Semana, Semana, Mês, Trimestre, AF</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Español</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Año, Día, Día de la Semana, Semana, Mes, Trimestre, AF</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Sueco</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">År, Dag, Veckodag, Vecka, Månad, Kvartal, Räkenskapsåret</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Thai</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">ปี, วัน, วันของสัปดาห์, สัปดาห์, เดือน, ไตรมาส, FY</td></tr></tbody></table>

## Limpieza de nombre de campo

Los nombres de campo que contienen unos caracteres específicos o unas letras en mayúsculas determinadas se reformulan. Los corchetes en valores de campo se convierten automáticamente a paréntesis.

### Nombres de campo con caracteres de subrayado, espacios o tabulaciones

Los caracteres de subrayado (\_) no iniciales y finales de los nombres de campo se convierten en caracteres de espacio ( ). Los caracteres de retorno de carro o avance de línea de un nombre de campo se eliminan. No obstante, los nombres de campo que incluyen caracteres de subrayado iniciales no se modifican. Además, se eliminan los espacios iniciales y finales de los nombres de campo. Este tipo de limpieza de nombres de campo solo es válido para los idiomas inglés, francés, alemán, portugués y español.

> **Ejemplo 1:** El nombre de campo “Country\_Name” se convierte en “Country Name”.  
> **Ejemplo 2:** El nombre de campo “\_Days\_On\_Market” se convierte en “\_Days On Market”.

Los nombres de campo con varios caracteres de subrayado seguidos no se modifican. Por ejemplo, “Country\_\_Name” se queda como “Country\_\_Name”.

Si un nombre de campo contiene varios caracteres de tabulación, las tabulaciones se convierten en guiones bajos.

### Nombres de campo y el uso de mayúsculas

Los nombres de campo que emplean letras en mayúscula con caracteres que no son letras se convierten en letras en minúscula, excepto los caracteres situados inmediatamente después del carácter que no es una letra.

Además, los nombres de campo que usan letras en minúscula se convierten de modo que la primera letra del nombre de campo se pone en mayúscula.

Este tipo de limpieza de nombres de campo solo es válido para los idiomas inglés, francés, alemán, portugués y español.

> **Ejemplo 1:** El nombre de campo “PC1” se convierte en “Pc1”. El nombre de campo “COUNTRY\_NAME” se convierte en “Country Name”. Sin embargo, “Budget COGS” sigue como “Budget COGS”.  
> **Ejemplo 2:** El nombre de campo “FDA” no cambia. Sin embargo, el nombre de c ampo “FDA\_Sales” se convierte en “Fda Sales”.  
> **Ejemplo 3:** El nombre de campo “age” se convierte en “Age”.

Se agregan caracteres de espacio a los límites de mayúsculas y minúsculas de los nombres de campo que contienen mayúsculas y minúsculas mezcladas con caracteres que no son letras.

**Ejemplo:**El nombre de campo “ThisCase” se convierte en “This Case”.

## Nombres de campo de dos o tres letras

Los nombres de campo de dos o tres letras que forman parte de una frase de varias palabras se convierten de modo que cada letra de la palabra se pone en mayúscula, a menos que la palabra de dos o tres letras contenga una vocal (i.e., a, e, i, o, u).

> **Ejemplo:** El nombre de campo "Unit Qty" se convierte en "Unit QTY". Sin embargo, el nombre de campo "Sales Amt" se queda como "Sales Amt".

Hay numerosas siglas de tres letras que pasan a escribirse en mayúsculas. Los ejemplos de acrónimos de tres letras incluyen los siguientes:

<table style="mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col style="width: 108px;" class="TableStyle-Basic-Border-Column-Column1"><col style="width: 118px;" class="TableStyle-Basic-Border-Column-Column1"><col style="width: 108px;" class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">CIF</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">FDA</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">MPI</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">DMA</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">FOB</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">MSA</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">DOB</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">FTE</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">SKU</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">EIN</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">KPI</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">UPC</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ESP</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">LOB</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">URL</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">&nbsp;</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">&nbsp;</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">USD</td></tr></tbody></table>

Los siguientes nombres de campo pasan a escribirse en mayúsculas, a menos que el nombre aparezca al principio del nombre de campo:

<table style="mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col style="width: 108px;" class="TableStyle-Basic-Border-Column-Column1"><col style="width: 118px;" class="TableStyle-Basic-Border-Column-Column1"><col style="width: 108px;" class="TableStyle-Basic-Border-Column-Column1"><col style="width: 108px;" class="TableStyle-Basic-Border-Column-Column1"><col style="width: 108px;" class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1st</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">as</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">down</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">of</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">th (sufijo tras un número)</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2nd</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">at</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">for</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">on</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">than</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">3rd</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">but</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">in</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">off</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">the</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">a</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">by</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">inclu.</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">or</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">to</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">an</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">de</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">into</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">over</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">vs</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">and</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">da</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">la</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">per</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">with</td></tr></tbody></table>

**Nota:** No se modifica el uso de mayúsculas y minúsculas de los nombres de campo que solo constan de una letra.

## Deshacer los cambios efectuados por Tableau

Si prefiere mantener los tipos y los nombres de campo especificados por los datos subyacentes, puede deshacer los cambios efectuados por Tableau de forma manual (a nivel de fuente de datos) o automática (a nivel de aplicación).

**Para deshacer los cambios manualmente**

1. Abra el libro de trabajo y vaya a la página Fuente de datos.
2. Haga clic en la flecha desplegable del campo con los cambios que desea deshacer y seleccione Restablecer nombre.

**Si hay varios campos que desea cambiar**

1. Abra el libro de trabajo y vaya a la página Fuente de datos.
2. De manera opcional, haga clic en el botón de la cuadrícula de metadatos.
3. Use **Ctrl + clic** (Windows) o **Comando + clic** (Mac) para seleccionar los campos que contienen los cambios que desea deshacer.
4. Haga clic en la flecha desplegable de cualquiera de los campos seleccionados y seleccione **Restablecer nombre**.

Para deshacer automáticamente los cambios efectuados por Tableau a nivel de aplicación, siga el procedimiento descrito en el artículo [Overriding Automatic Field Renaming](http://kb.tableau.com/articles/howto/overriding-automatic-field-renaming?lang=es-es) (Anulación del cambio de nombres automático). Este método afecta a todas las fuentes de datos a las que acceda desde Tableau Desktop.