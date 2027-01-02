---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 603d2f7924ecf0417891dcf6e054ec0e4482f3e3311dcd71b57dc3630e3dd00a
title: Compreender melhorias na nomeação e detecção de tipos de campos
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/data_clean_adm.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/data_clean_adm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b4a362481b6f1ca945ba9533b4cf12d4d91a607aeef8e58e6bca7a5289167509
description: Understand how Tableau detects field types and improves field names automatically.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Pular para o conteúdo principal](#main-content)

# Compreender melhorias na nomeação e detecção de tipos de campos

O Tableau usa uma coleção de padrões usados comumente para detectar e transformar seus dados para facilitar a sua interação. Por exemplo, ao trabalhar com campos no painel Dados, o Tableau obtém os dados da sua fonte de dados, detecta o tipo e os divide em dimensões e medidas.

> [!TIP]
> 
> **Observação:** o Tableau nunca altera os dados subjacentes.

O Tableau também pode detectar campos que devem ser tratados como dimensões e limpar os nomes de campos ao torná-los mais legíveis. Essas melhorias só serão visíveis quando os nomes de campo, originados dos cabeçalhos de coluna na sua fonte de dados, atenderem aos padrões ou condições descritas abaixo.

## Novos campos adicionados a dados subjacentes

Se você adicionar novos campos aos dados subjacentes e atualizar a fonte de dados no Tableau, os campos recém-adicionados manterão seus nomes originais de banco de dados. Se desejar que o Tableau renomeie automaticamente esses campos, você precisará criar uma nova conexão para essa mesma fonte de dados.

Caso prefira manter os tipos e os nomes dos campos de dados subjacentes, consulte a seção [Desfazer as alterações feitas pelo Tableau](#Revert) na parte inferior deste artigo.

## Campos que são tratados como uma dimensão

Os nomes de campo que contêm determinadas palavras-chave serão tratados como dimensões, mesmo se os valores desses campos forem numéricos.

### Código de palavras-chave, Chave e ID

Nomes de campo que contêm as palavras-chave a seguir e atendem às condições listadas são tratados como dimensões em vez de medidas.

**Condições:**

- Contém código de palavra-chave, ID ou chave.
- As palavras-chave separadas de outros textos no nome de campo por caracteres não alfabéticos, todos em maiúscula ou a primeira letra estiver em maiúscula em um nome de campo com capitalização mista.
- As palavras-chave estão no começo ou fim do nome do campo, com caracteres iniciais e finais não alfabéticos. Em chinês, japonês e coreano, a palavra-chave deve estar localizada no final do nome de campo.

| Idioma | Palavras-chave |
| --- | --- |
| Inglês (Reino Unido e EUA) | Code, Id, Key |
| Chinês (simplificado) | 代码, ID, 键 |
| Chinês (Tradicional) | 代碼, ID, 金鑰 |
| Holandês | Code, ID, Sleutel |
| Francês (Canadá e França) | Code, ID, Clé |
| Alemão | Code, ID, Schlüssel |
| Italiano | Codice, ID, Chiave |
| Japonês | コード, ID, キー |
| Coreano | 코드, ID, 키 |
| Português | Código, ID, Chave |
| Espanhol | Código, ID, Clave |
| Sueco | Kod, ID, NPh eyckel |
| Tailandês | รหัส, ID, คีย์ |

### Número de palavras-chave, Num e Nº

Nomes de campo que contenham Número, Num ou Nº são tratados como dimensão em vez de medida. Por exemplo, “Número de registro” é tratado como uma dimensão, diferente de “Número de registro”. Além disso, os nomes de campos japoneses e coreanos devem ter, no máximo, quatro caracteres.

| Idioma | Palavras-chave |
| --- | --- |
| Inglês (Reino Unido e EUA) | Number, Num, Nbr |
| Chinês (simplificado) | 数字 |
| Chinês (Tradicional) | 數字 |
| Holandês | Nummer, nr. |
| Francês (Canadá e França) | Nombre |
| Alemão | Nr, Nummer |
| Italiano | Número, N° |
| Japonês | 数値 |
| Coreano | 숫자 |
| Português | Número |
| Espanhol | Número |
| Sueco | Nummer |
| Tailandês | ตัวเลข |

### Palavras-chave relacionadas a datas

Nomes de campo contendo palavras-chave reconhecidas como partes de datas são tratados como dimensões. Estes nomes de campo podem conter somente uma palavra adicional não relacionada aos dados para se qualificarem. Por exemplo, “Ano fiscal” é tratado como dimensão, diferente de “Informações de ano fiscal”. Além disso, os nomes de campo em chinês devem ter, no máximo, quatro caracteres e não conter dígitos. Os nomes de campos japoneses e coreanos devem ter, no máximo, quatro caracteres.

<table style="mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 50%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 50%;"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Idioma</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">Palavras-chave</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Inglês (Reino Unido e EUA)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Year, Yr, Day, Day of Week, Week, Wk, Month, Quarter, Qtr, FY</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Chinês (simplificado)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">年, 天, 周中某天, 周, 月, 季度, 会计年度</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Chinês (Tradicional)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">年, 天, 週中某天, 週, 月, 季, 會計年度</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Holandês</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Jaar, Jr, Dag, Dag Van De Week, Week, Wk, Maand, Kwartaal, Q,</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Francês (Canadá e França)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Année, Jour, Jour de la Semaine, Semaine, Mois, Trimestre, AF</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Alemão</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Jahr, Tag, Wochentag, Woche, Monat, Quartal, GJ</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Italiano</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Anno, Giorno, Giorno della Settimana, Settimana, Sett, Mese, Trimestre, Trim, AF</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Japonês</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">年, 日, 曜日, 週, 月, 四半期, 年度</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Coreano</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">년, 일, 요일, 주, 월, 분기, 회계 연도</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Português</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Ano, Dia, Dia da Semana, Semana, Mês, Trimestre, AF</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Espanhol</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Año, Día, Día de la Semana, Semana, Mes, Trimestre, AF</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Sueco</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">År, Dag, Veckodag, Vecka, Månad, Kvartal, Räkenskapsåret</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Tailandês</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">ปี, วัน, วันของสัปดาห์, สัปดาห์, เดือน, ไตรมาส, FY</td></tr></tbody></table>

## Limpeza de nome de campo

Os nomes de campo que contêm caracteres específicos ou letra maiúscula, de certo modo, são renomeados. Os valores de campo que incluem colchetes são convertidos automaticamente em parênteses.

### Nomes de campo com caracteres sublinhado, espaço e tabulação

Caracteres de sublinhado (\_) no meio e no final de nomes de campo são convertidos para caracteres de espaço ( ). Quebra de linha ou caracteres e feed de linha em um nome de campo são removidos. No entanto, os nomes de campo que contêm sublinhado na frente permanecem inalterados. Além disso, os espaços na frente e atrás dos nomes de campo são removidos. Este tipo de limpeza de nome de campo aplica-se somente aos idiomas inglês, francês, alemão, português e espanhol.

> **Exemplo 1:** o nome de campo “Country\_Name” é convertido para “Country Name”.  
> **Exemplo 2:** O nome de campo “\_Days\_On\_Market” é convertido para “\_Days On Market”.

Nomes de campo que contêm vários sublinhados seguidos permanecem inalterados. Por exemplo, “Country\_\_Name” permanece como “Country\_\_Name”.

Se um nome de campo contiver vários caracteres de tabulação, as tabulações serão convertidas em sublinhados.

### Nomes de campo e capitalização

Nomes de campos que usam todas as letras maiúsculas com caracteres não alfabéticos são convertidos a letras minúsculas, exceto os caracteres imediatamente após o caractere não alfabético.

Além disso, os nomes de campo que usam todas as letras em minúscula são convertidos, de modo que a primeira letra no nome esteja em maiúscula.

Este tipo de limpeza de nome de campo aplica-se somente aos idiomas inglês, francês, alemão, português e espanhol.

> **Exemplo 1:** O nome de campo “PC1” é convertido para “Pc1.” O nome de campo “COUNTRY\_NAME” é convertido para “Country Name”. No entanto, “Budget COGS” permanece como “Budget COGS” .  
> **Exemplo 2:** O nome de campo “FDA” não se altera. No entanto, o nome de campo “FDA\_Sales” é convertido para “Fda Sales”.  
> **Exemplo 3:** O nome de campo “age” é convertido para “Age”.

Os caracteres de espaço são adicionados aos limites de capitalização dos nomes de campo com capitalização mista e caracteres que não são letras.

**Exemplo:** O nome de campo “ThisCase” é convertido para “This Case”.

## Nomes de campo com duas ou três letras de extensão

Os nomes de campo com duas ou três letras de extensão, que são parte de uma frase com várias palavras, são convertidos de modo que cada letra na palavra esteja em letra maiúscula, a menos que uma palavra de duas ou três letras contenha uma vogal (isto é: a, e, i, o ou u).

> **Exemplo:** o nome de campo "Unit Qty" é convertido para "Unit QTY". Entretanto, o nome de campo "Sales Amt" permanece como "Sales Amt" .

Vários acrônimos de três letras são convertidos para maiúsculas. Os exemplos de acrônimos de três letras incluem o seguinte:

<table style="mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col style="width: 108px;" class="TableStyle-Basic-Border-Column-Column1"><col style="width: 118px;" class="TableStyle-Basic-Border-Column-Column1"><col style="width: 108px;" class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">CIF</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">FDA</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">MPI</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">DMA</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">FOB</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">MSA</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">DOB</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">FTE</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">SKU</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">EIN</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">KPI</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">UPC</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ESP</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">LOB</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">URL</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">&nbsp;</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">&nbsp;</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">USD</td></tr></tbody></table>

Os nomes de campo a seguir são convertidos para todas as letras em minúscula, a menos que estejam no início do nome do campo:

<table style="mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col style="width: 108px;" class="TableStyle-Basic-Border-Column-Column1"><col style="width: 118px;" class="TableStyle-Basic-Border-Column-Column1"><col style="width: 108px;" class="TableStyle-Basic-Border-Column-Column1"><col style="width: 108px;" class="TableStyle-Basic-Border-Column-Column1"><col style="width: 108px;" class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1º</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">como</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">baixo</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">de</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">th (sufixo após um número)</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2º</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">em</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">para</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">em</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">que</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">3º</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">mas</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">em</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">desativado</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">o</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">a</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">por</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">inclu.</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ou</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">para</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">um</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">de</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">em</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">sobre</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">vs</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">e</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">da</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">la</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">por</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">com</td></tr></tbody></table>

**Observação:** a capitalização dos nomes de campo que tenham somente uma letra permanece inalterada.

## Desfazer as alterações feitas pelo Tableau

Caso prefira manter os tipos e os nomes dos campos especificados pelos dados subjacentes, é possível desfazer as alterações feitas pelo Tableau manualmente, no nível da fonte de dados, ou automaticamente, no nível do aplicativo.

**Para desfazer as alterações manualmente**

1. Abra a pasta de trabalho e vá para a página Fonte de dados.
2. Clique na seta suspensa do campo com as alterações que deseja desfazer e selecione Redefinir nome.

**Se houver vários campos que você deseja alterar**

1. Abra a pasta de trabalho e vá para a página Fonte de dados.
2. Como opção, clique no botão da grade de metadados.
3. **Ctrl+clique** (Windows) ou **Command+clique** (Mac) para selecionar oc campos com as alterações que deseja desfazer.
4. Clique na seta suspensa de qualquer linha selecionada e escolha **Redefinir nome**.

Para desfazer automaticamente as alterações feitas pelo Tableau no nível do aplicativo, siga o procedimento no artigo [Substituição de renomeamento automático do campo](http://kb.tableau.com/articles/howto/overriding-automatic-field-renaming?lang=pt-br). Esse método afeta todas as fontes de dados que você acessa do Tableau Desktop.