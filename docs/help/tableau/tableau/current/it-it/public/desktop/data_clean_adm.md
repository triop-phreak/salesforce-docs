---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 52466a72d5f52bdea8562cf034698be9f9eebfc748a30b0afa63bc80c4204106
title: Ottimizzazione del rilevamento del tipo di campo e dell’assegnazione dei nomi
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/data_clean_adm.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/data_clean_adm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ba26ef9a3601cf520334b70470b8a1f19bf639ce5d6bf8440a036e541ce9c7f7
description: Understand how Tableau detects field types and improves field names automatically.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Ottimizzazione del rilevamento del tipo di campo e dell’assegnazione dei nomi

Tableau utilizza una raccolta di modelli comunemente utilizzati per rilevare e trasformare i dati in modo che l’interazione con essi sia più facile. Quando, ad esempio, utilizzi campi nel riquadro Dati, Tableau recupera i dati dall’origine dati, ne rileva il tipo e quindi lo divide in dimensioni e misure.

> [!TIP]
> 
> **Nota:** Tableau non modifica mai le informazioni sottostanti.

Tableau può inoltre rilevare i campi che devono essere gestiti come dimensioni e ripulisce i nomi dei campi, rendendoli più leggibili. Riesci a vedere questi miglioramenti solo quando i nomi dei campi, provenienti dalle intestazioni di colonna nell’origine dati, soddisfano i modelli o le condizioni descritte di seguito.

## Nuovi campi aggiunti ai dati sottostanti

Se aggiungi nuovi campi ai dati sottostanti e poi aggiorni l’origine dati in Tableau, i campi appena aggiunti manterranno i nomi dei database originali. Se desideri che Tableau rinomini automaticamente tali campi, devi creare una nuova connessione alla stessa origine dati.

Se preferisci mantenere i tipi di campo e i nomi di campo come nei dati sottostanti, vedi la sezione [Annulla le modifiche apportate da Tableau](#Revert) in fondo a questo articolo.

## Campi considerati come dimensione

I nomi di campo contenenti determinate parole chiave vengono considerati come dimensioni, anche se i valori per tali campi sono numerici.

### Parole chiave Codice, Chiave e ID

I nomi di campo che contengono le seguenti parole chiave e che soddisfano le condizioni elencate sono trattati come dimensioni anziché come misure.

**Condizioni:**

- Contiene le parole chiave Codice, ID o Chiave.
- Le parole chiave sono separate da altro testo nel nome del campo da caratteri non alfabetici, tutti in maiuscolo, oppure la prima lettera è maiuscola in un nome di campo che altrimenti ha una combinazione di maiuscole e minuscole.
- Le parole chiave si trovano all’inizio o alla fine del nome del campo, con caratteri iniziali o finali non alfabetici. In cinese, giapponese e coreano la parola chiave deve essere posizionata alla fine del nome del campo.

| Lingua | Parole chiave |
| --- | --- |
| Inglese (Regno Unito e Stati Uniti) | Code, Id, Key |
| Cinese (semplificato) | 代码, ID, 键 |
| Cinese (tradizionale) | 代碼, ID, 金鑰 |
| Olandese | Code, ID, Sleutel |
| Francese (Canada e Francia) | Code, ID, Clé |
| Tedesco | Code, ID, Schlüssel |
| Italiano | Codice, ID, Chiave |
| Giapponese | コード, ID, キー |
| Coreano | 코드, ID, 키 |
| Portoghese | Código, ID, Chave |
| Spagnolo | Código, ID, Clave |
| Svedese | Kod, ID, NPh eyckel |
| Tailandese | รหัส, ID, คีย์ |

### Parole chiave Numero, Num e Nbr

I nomi di campo che terminano con Numero, Num o Nbr vengono considerati come una dimensione anziché come una misura. Ad esempio, “Record Numero” viene considerato come una dimensione ma non “Numero di record”. Inoltre, il nome del campo in coreano deve essere composto da quattro o meno caratteri.

| Lingua | Parole chiave |
| --- | --- |
| Inglese (Regno Unito e Stati Uniti) | Number, Num, Nbr |
| Cinese (semplificato) | 数字 |
| Cinese (tradizionale) | 數字 |
| Olandese | Nummer, nr. |
| Francese (Canada e Francia) | Nombre |
| Tedesco | Nr, Nummer |
| Italiano | Numero, N° |
| Giapponese | 数値 |
| Coreano | 숫자 |
| Portoghese | Número |
| Spagnolo | Número |
| Svedese | Nummer |
| Tailandese | ตัวเลข |

### Parole chiave relative alle date

I nomi di campo contenenti parole chiave riconosciute come parti di data vengono trattati come dimensioni. Questi nomi di campo possono contenere solo una sola parola aggiuntiva non correlata alle date come qualifica. Ad esempio, “Anno fiscale” viene considerato come una dimensione ma non “Informazioni sull’anno fiscale”. Inoltre, i nomi di campo cinesi devono essere composti da quattro o meno caratteri e non possono contenere cifre. I nomi di campo giapponesi e coreani devono essere composti da quattro o meno caratteri.

<table style="mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 50%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 50%;"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Lingua</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">Parole chiave</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Inglese (Regno Unito e Stati Uniti)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Year, Yr, Day, Day of Week, Week, Wk, Month, Quarter, Qtr, FY</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Cinese (semplificato)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">年, 天, 周中某天, 周, 月, 季度, 会计年度</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Cinese (tradizionale)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">年, 天, 週中某天, 週, 月, 季, 會計年度</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Olandese</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Jaar, Jr, Dag, Dag Van De Week, Week, Wk, Maand, Kwartaal, Q,</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Francese (Canada e Francia)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Année, Jour, Jour de la Semaine, Semaine, Mois, Trimestre, AF</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Tedesco</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Jahr, Tag, Wochentag, Woche, Monat, Quartal, GJ</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Italiano</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Anno, Giorno, Giorno della Settimana, Settimana, Sett, Mese, Trimestre, Trim, AF</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Giapponese</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">年, 日, 曜日, 週, 月, 四半期, 年度</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Coreano</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">년, 일, 요일, 주, 월, 분기, 회계 연도</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Portoghese</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Ano, Dia, Dia da Semana, Semana, Mês, Trimestre, AF</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Spagnolo</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Año, Día, Día de la Semana, Semana, Mes, Trimestre, AF</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Svedese</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">År, Dag, Veckodag, Vecka, Månad, Kvartal, Räkenskapsåret</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Tailandese</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">ปี, วัน, วันของสัปดาห์, สัปดาห์, เดือน, ไตรมาส, FY</td></tr></tbody></table>

## Pulitura dei nomi di campo

I nomi di campo contenenti caratteri specifici o caratteri maiuscoli in un determinato modo vengono rinominati. I valori dei campi che includono parentesi quadre vengono convertiti automaticamente in parentesi.

### Nomi di campo con caratteri di sottolineatura, spazi o tabulazioni

I caratteri di sottolineatura (\_) che non si trovano in posizione iniziale o finale nei nomi di campo vengono convertiti in caratteri di spaziatura ( ). I caratteri di ritorno a capo o di avanzamento riga in un nome di campo vengono rimossi. Tuttavia, i nomi di campo contenenti caratteri di sottolineatura iniziali rimangono invariati. Vengono inoltre rimossi gli spazi iniziali e finali nei nomi di campo. Questo tipo di pulizia dei nomi di campo si applica solo alle seguenti lingue: inglese, francese, tedesco, portoghese e spagnolo.

> **Esempio 1:** il nome di campo “Nome\_Paese” si converte in “Nome Paese”.  
> **Esempio 2:** il nome di campo “\_Giorni\_Sul\_Mercato” viene convertito in “Giorni Sul Mercato”.

I nomi di campo con caratteri di sottolineatura multipli consecutivi rimangono invariati. Ad esempio, "Nome\_\_Paese" rimane "Nome\_\_Paese".

Se un nome di campo contiene più caratteri di tabulazione, le tabulazioni vengono convertite in caratteri di sottolineatura.

### Nomi di campo e maiuscole

I nomi di campo che utilizzano tutte lettere maiuscole con caratteri non alfabetici vengono convertiti in tutte lettere minuscole, ad eccezione dei caratteri che vengono immediatamente dopo il carattere non alfabetico.

Inoltre, i nomi di campo che utilizzano tutte lettere minuscole vengono convertiti in modo che la prima lettera del nome del campo sia maiuscola.

Questo tipo di pulizia dei nomi di campo si applica solo alle seguenti lingue: inglese, francese, tedesco, portoghese e spagnolo.

> **Esempio 1:** il nome di campo “PC1” viene convertito in “Pc1”. Il nome di campo "NOME\_PAESE" viene convertito in "Nome Paese". Tuttavia, "Budget COGS" rimane "Budget COGS".  
> **Esempio 2:** il nome di campo “FDA” non cambia. Tuttavia, il nome di campo “FDA\_Sales” viene convertito in “Fda Sales”.  
> **Esempio 3:** il nome di campo “age” viene convertito in “Age”.

I caratteri di spaziatura vengono aggiunti ai margini dei nomi di campo che contengono caratteri maiuscoli e minuscoli con caratteri non alfabetici.

**Esempio:** il nome di campo "QuestoCaso" viene convertito in "Questo Caso".

## Nomi di campo di due o tre lettere

I nomi di campo lunghi due o tre lettere che fanno parte di un’espressione con più parole vengono convertiti in modo che ogni lettera della parola sia maiuscola, a meno che la parola di due o tre lettere non contenga una vocale (ad esempio, a, e, i, o, u).

> **Esempio:** il nome di campo "Unit Qty" viene convertito in "Unit QTY". Tuttavia, il nome di campo "Sales Amt" rimane "Sales Amt".

Diversi acronimi di tre lettere vengono convertiti in maiuscolo. Tra gli esempi di acronimi di tre lettere rientrano:

<table style="mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col style="width: 108px;" class="TableStyle-Basic-Border-Column-Column1"><col style="width: 118px;" class="TableStyle-Basic-Border-Column-Column1"><col style="width: 108px;" class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">CIF</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">FDA</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">MPI</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">DMA</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">FOB</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">MSA</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">DOB</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">FTE</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">SKU</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">EIN</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">KPI</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">UPC</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ESP</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">LOB</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">URL</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">&nbsp;</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">&nbsp;</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">USD</td></tr></tbody></table>

I seguenti nomi di campo vengono convertiti in tutte lettere minuscole, a meno che il nome non si trovi all’inizio del nome del campo:

<table style="mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col style="width: 108px;" class="TableStyle-Basic-Border-Column-Column1"><col style="width: 118px;" class="TableStyle-Basic-Border-Column-Column1"><col style="width: 108px;" class="TableStyle-Basic-Border-Column-Column1"><col style="width: 108px;" class="TableStyle-Basic-Border-Column-Column1"><col style="width: 108px;" class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1st</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">as</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">down</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">of</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">th (suffisso posto dopo un numero)</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2nd</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">at</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">for</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">on</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">than</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">3rd</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">but</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">in</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">off</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">the</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">a</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">by</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">inclu.</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">or</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">to</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">an</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">de</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">into</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">over</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">vs</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">and</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">da</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">la</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">per</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">with</td></tr></tbody></table>

**Nota:** I nomi di campo di una sola lettera restano invariati.

## Annulla le modifiche apportate da Tableau

Se preferisci mantenere i tipi di campo e i nomi di campo specificati dai dati sottostanti, puoi annullare le modifiche apportate da Tableau o manualmente, a livello di origine dati, oppure automaticamente, a livello di applicazione.

**Per annullare le modifiche manualmente**

1. Apri la cartella di lavoro e vai alla pagina Origine dati.
2. Fai clic sulla freccia a discesa del campo con le modifiche che desideri annullare e seleziona Reimposta nome.

**Se sono presenti più campi da modificare**

1. Apri la cartella di lavoro e vai alla pagina Origine dati.
2. Facoltativamente, fai clic sul pulsante della griglia dei metadati.
3. Premi **CTRL+clic** (Windows) o **Comando+clic** (Mac) per selezionare i campi contenenti le modifiche da annullare.
4. Fai clic sulla freccia a discesa per uno dei campi selezionati e seleziona **Reimposta nome**.

Per annullare automaticamente le modifiche apportate da Tableau a livello dell’applicazione, esegui la procedura descritta nell’articolo [Sovrascrivi la rinomina automatica del campo](http://kb.tableau.com/articles/howto/overriding-automatic-field-renaming?lang=it-it). Questo metodo funziona su tutte le origini dati a cui puoi accedere da Tableau Desktop.