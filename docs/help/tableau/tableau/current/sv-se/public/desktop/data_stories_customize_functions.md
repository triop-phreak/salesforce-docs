---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ab4d88c047c89d4284a579b2037306154ece42a2e94cebe040ffe932f9314081
title: "Anpassa din Tableau-databerättelse: Funktioner"
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/data_stories_customize_functions.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/data_stories_customize_functions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5425d1e983d5300211b5db1c3c0daa7f81404f936fd30a458448c85ad7200a7e
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Hoppa till huvudinnehåll](#main-content)

# Anpassa din Tableau-databerättelse: Funktioner

**Viktiga ändringar för Tableau Databerättelser**

Tableau Databerättelser fasades ut i Tableau Desktop, Tableau Cloud och Tableau Server i januari 2025 (2025.1). Tack vare framsteg inom tekniken för naturligt språk kan vi utveckla ett förbättrat gränssnitt, där det är enklare att ställa frågor om data och hålla koll på förändringar. Mer information finns i blogginlägget [How Tableau Pulse powered by Tableau AI is Reimagining the Data Experience](https://www.tableau.com/sv-se/blog/tableau-pulse-and-tableau-ai) (på engelska).

Om du vill anpassa din Tableau-databerättelse med en funktion, hjälper det att veta vilka funktioner du kan använda, vad varje funktion gör och vilka dimensioner och mått du behöver för varje funktion.

Lär dig att [Lägg till funktioner](https://help.tableau.com/current/public/desktop/sv-se/data_stories_customize.htm#Add) i din databerättelse.  
  

Klicka på en bokstav för att se de funktioner som börjar med den bokstaven. Om det inte finns några funktioner som börjar med den bokstaven visas de funktioner som börjar med nästa bokstav i alfabetet. Du kan även trycka på Ctrl+F (Cmd-F på en Mac) vilket öppnar en sökruta som du kan använda för att söka efter en specifik funktion på sidan.

[A](#A) [B](#C) [C](#C) [D](#D) [E](#E) [F](#F) [G](#G) [H](#H) [I](#I) [J](#L) [K](#L) [L](#L) [M](#M) [N](#N) [O](#P) [P](#P) [Q](#R) [R](#R) [S](#S) [T](#T) [U](#U) [V](#V) [W](#W) [X](#X) [Y](#Y) [Z](#Z)

  

#### Genomsnitt

Beskrivning: Medelvärdet för det angivna mätvärdet.

Syntax: Genomsnitt(dimension, mätvärde, filterDimensionsvärde)  
  

#### Antal

Beskrivning: Antalet dimensionsvärden inom en angiven dimension.

Syntax: Antal(dimension)  
  

#### Skillnad

Beskrivning: Skillnaden i mätvärden mellan de två angivna dimensionsvärdena.

Syntax: Skillnad(dimension, mätvärde, förstaDimensionsvärde, andraDimensionsvärde, filterDimensionsvärde)  
  

#### SkillnadFrånMedelvärde

Beskrivning: Skillnaden mellan medelvärdet och mätvärdet för det angivna dimensionsvärdet.

Syntax: SkillnadFrånMedelvärde(dimension, mätvärde, förstaDimensionsvärde, filterDimensionsvärde)  
  

#### Riktning

Beskrivning: Språk som beskriver riktningen (t.ex. ökning eller minskning) mellan mätvärden för de två angivna dimensionsvärdena.

Syntax: Riktning(dimension, mätvärde, förstaDimensionsvärde, andraDimensionsvärde, filterDimensionsvärde, fras)  
  

#### Slutetikett

Beskrivning: Namnet på den sista perioden i serien.

Syntax: Etikett(mätvärde)  
  

#### Slutvärde

Beskrivning: Värdet vid den sista perioden i serien för det angivna mätvärdet.

Syntax: Slutvärde(mätvärde, filterDimensionsvärde)  
  

#### Etikett

Beskrivning: Etiketten för det angivna mätvärdet.

Syntax: Etikett(mätvärde)  
  

#### StörstaNegativaFörändringsskillnad

Beskrivning: Värdet av den största negativa skillnaden mellan olika perioder, på absolut basis, i den angivna serien.

Syntax: StörstaNegativaFörändringsskillnad(mätvärde, filterDimensionsvärde)  
  

#### SlutetikettFörStörstaNegativaFörändring

Beskrivning: Namnet på slutperioden för den största negativa skillnaden mellan olika perioder, på absolut basis, i den angivna serien.

Syntax: SlutetikettFörStörstaNegativaFörändring(mätvärde, filterDimensionsvärde)  
  

#### SlutvärdeFörStörstaNegativaFörändring

Beskrivning: Slutvärdet för den största negativa skillnaden mellan olika perioder, på absolut basis, i den angivna serien.

Syntax: SlutvärdeFörStörstaNegativaFörändring(mätvärde, filterDimensionsvärde)  
  

#### StörstaNegativaFörändringsskillnadIProcent

Beskrivning: Den procentuella förändringen av den största negativa skillnaden mellan olika perioder, på absolut basis, i den angivna serien.

Syntax: StörstaNegativaFörändringsskillnadIProcent(mätvärde, filterDimensionsvärde)  
  

#### StartetikettFörStörstaNegativaFörändring

Beskrivning: Namnet på startperioden för den största negativa skillnaden mellan olika perioder, på absolut basis, i den angivna serien.

Syntax: StartetikettFörStörstaNegativaFörändring(mätvärde, filterDimensionsvärde)  
  

#### StartvärdeFörStörstaNegativaFörändring

Beskrivning: Startvärdet för den största negativa skillnaden mellan olika perioder, på absolut basis, i den angivna serien.

Syntax: StartvärdeFörStörstaNegativaFörändring(mätvärde, filterDimensionsvärde)  
  

#### StörstaNegativaSkillnadAvFörändringsprocent

Beskrivning: Värdet av den största negativa skillnaden mellan olika perioder, på procentbasis, i den angivna serien.

Syntax: StörstaNegativaSkillnadAvFörändringsprocent(mätvärde, filterDimensionsvärde)  
  

#### SlutetikettFörStörstaNegativaPercentuellaFörändring

Beskrivning: Namnet på slutperioden för den största negativa skillnaden mellan olika perioder, på procentbasis, i den angivna serien.

Syntax: SlutetikettFörStörstaNegativaPercentuellaFörändring(mätvärde, filterDimensionsvärde)  
  

#### SlutvärdeFörStörstaNegativaPercentuellaFörändring

Beskrivning: Slutvärdet för den största negativa skillnaden mellan olika perioder, på procentbasis, i den angivna serien.

Syntax: SlutvärdeFörStörstaNegativaPercentuellaFörändring(mätvärde, filterDimensionsvärde)  
  

#### StörstaNegativaProcentuellaFörändringsskillnad

Beskrivning: Den procentuella förändringen av den största negativa skillnaden mellan olika perioder, på procentbasis, i den angivna serien.

Syntax: StörstaNegativaProcentuellaFörändringsskillnad(mätvärde, filterDimensionsvärde)  
  

#### StartetikettFörStörstaNegativaProcentuellaFörändring

Beskrivning: Namnet på startperioden för den största negativa skillnaden mellan olika perioder, på procentbasis, i den angivna serien.

Syntax: StartetikettFörStörstaNegativaProcentuellaFörändring(mätvärde, filterDimensionsvärde)  
  

#### StartvärdeFörStörsta NegativaProcentuellaFörändring

Beskrivning: Startvärdet för den största negativa skillnaden mellan olika perioder, på procentbasis, i den angivna serien.

Syntax: StartvärdeFörStörsta NegativaProcentuellaFörändring(mätvärde, filterDimensionsvärde)  
  

#### StörstaPositivaFörändringsskillnad

Beskrivning: Värdet av den största positiva skillnaden mellan olika perioder, på absolut basis, i den angivna serien.

Syntax: StörstaPositivaFörändringsskillnad(mätvärde, filterDimensionsvärde)  
  

#### SlutetikettFörStörstaPositivaFörändring

Beskrivning: Namnet på slutperioden för den största positiva skillnaden mellan olika perioder, på absolut basis, i den angivna serien.

Syntax: SlutetikettFörStörstaPositivaFörändring(mätvärde, filterDimensionsvärde)  
  

#### SlutvärdeFörStörstaPositivaFörändring

Beskrivning: Slutvärdet för den största positiva skillnaden mellan olika perioder, på absolut basis, i den angivna serien.

Syntax: SlutvärdeFörStörstaPositivaFörändring(mätvärde, filterDimensionsvärde)  
  

#### StörstaPositivaSkillnadAvFörändringsprocent

Beskrivning: Den procentuella förändringen av den största positiva skillnaden mellan olika perioder, på absolut basis, i den angivna serien.

Syntax: StörstaPositivaSkillnadAvFörändringsprocent(mätvärde, filterDimensionsvärde)  
  

#### StartetikettFörStörstaPositivaFörändring

Beskrivning: Namnet på startperioden för den största positiva skillnaden mellan olika perioder, på absolut basis, i den angivna serien.

Syntax: StartetikettFörStörstaPositivaFörändring(mätvärde, filterDimensionsvärde)  
  

#### StartvärdeFörStörstaPositivaFörändring

Beskrivning: Startvärdet för den största positiva skillnaden mellan olika perioder, på absolut basis, i den angivna serien.

Syntax: StartvärdeFörStörstaPositivaFörändring(mätvärde, filterDimensionsvärde)  
  

#### StörstaPositivaProcentuellaFörändringsskillnad

Beskrivning: Värdet av den största positiva skillnaden mellan olika perioder, på procentbasis, i den angivna serien.

Syntax: StörstaPositivaProcentuellaFörändringsskillnad(mätvärde, filterDimensionsvärde)  
  

#### SlutetikettFörStörstaPositivaProcentuellaFörändring

Beskrivning: Namnet på slutperioden för den största positiva skillnaden mellan olika perioder, på procentbasis, i den angivna serien.

Syntax: SlutetikettFörStörstaPositivaProcentuellaFörändring(mätvärde, filterDimensionsvärde)  
  

#### SlutvärdeFörStörstaPositivaProcentuellaFörändring

Beskrivning: Slutvärdet för den största positiva skillnaden mellan olika perioder, på procentbasis, i den angivna serien.

Syntax: SlutvärdeFörStörstaPositivaProcentuellaFörändring(mätvärde, filterDimensionsvärde)  
  

#### StörstaPositivaProcentuellaSkillnadAvProcentförändring

Beskrivning: Den procentuella förändringen av den största positiva skillnaden mellan olika perioder, på procentbasis, i den angivna serien.

Syntax: StörstaPositivaProcentuellaSkillnadAvProcentförändring(mätvärde, filterDimensionsvärde)  
  

#### StartetikettFörStörstaPositivaProcentuellaFörändring

Beskrivning: Namnet på startperioden för den största positiva skillnaden mellan olika perioder, på procentbasis, i den angivna serien.

Syntax: StartetikettFörStörstaPositivaProcentuellaFörändring(mätvärde, filterDimensionsvärde)  
  

#### StartvärdeFörStörstaPositivaProcentuellaFörändring

Beskrivning: Startvärdet för den största positiva skillnaden mellan olika perioder, på procentbasis, i den angivna serien.

Syntax: StartvärdeFörStörstaPositivaProcentuellaFörändring(mätvärde, filterDimensionsvärde)  
  

#### SkillnadöverLängstaEtapp

Beskrivning: Skillnaden över den längsta etappen av på varandra följande ökningar eller minskningar för den angivna serien.

Syntax: SkillnadöverLängstaEtapp(mätvärde, filterDimensionsvärde)  
  

#### RiktningFörLängstaEtapp

Beskrivning: Riktningen (positiv eller negativ) för den längsta etappen av på varandra följande ökningar eller minskningar för den angivna serien.

Syntax: RiktningFörLängstaEtapp(mätvärde, filterDimensionsvärde)  
  

#### SlutetikettFörLängstaEtapp

Beskrivning: Namnet på slutperioden för den längsta etappen av på varandra följande ökningar eller minskningar för den angivna serien.

Syntax: SlutetikettFörLängstaEtapp(mätvärde, filterDimensionsvärde)  
  

#### SlutvärdeFörLängstaEtapp

Beskrivning: Slutvärdet för den längsta etappen av på varandra följande ökningar eller minskningar för den angivna serien.

Syntax: SlutvärdeFörLängstaEtapp(mätvärde, filterDimensionsvärde)  
  

#### LängdFörLängstaEtapp

Beskrivning: Det största antalet perioder med på varandra följande ökningar eller minskningar för den angivna serien.

Syntax: LängdFörLängstaEtapp(mätvärde, filterDimensionsvärde)  
  

#### ProcentuellSkillnadÖverLängstaEtapp

Beskrivning: Den procentuella skillnaden över den längsta etappen av på varandra följande ökningar eller minskningar för den angivna serien.

Syntax: ProcentuellSkillnadÖverLängstaEtapp(mätvärde, filterDimensionsvärde)  
  

#### StartetikettFörLängstaEtapp

Beskrivning: Namnet på startperioden för den längsta etappen av på varandra följande ökningar eller minskningar för den angivna serien.

Syntax: StartetikettFörLängstaEtapp(mätvärde, filterDimensionsvärde)  
  

#### StartvärdeFörLängstaEtapp

Beskrivning: Startvärdet för den längsta etappen av på varandra följande ökningar eller minskningar för den angivna serien.

Syntax: StartvärdeFörLängstaEtapp(mätvärde, filterDimensionsvärde)  
  

#### Maxetikett

Beskrivning: Namnet på entiteten med maxvärdet för det angivna mätvärdet.

Syntax: Maxetikett(dimension, mätvärde, filterDimensionsvärde)  
  

#### Maxvärde

Beskrivning: Maxvärdet för det angivna mätvärdet.

Syntax: Maxvärde(mätvärde)  
  

#### Median

Beskrivning: Medianvärdet för det angivna mätvärdet.

Syntax: Median(dimension, mätvärde, filterDimensionsvärde)  
  

#### Minetikett

Beskrivning: Namnet på entiteten med minimivärdet för det angivna mätvärdet. Syntax: Minetikett(dimension, mätvärde, filterDimensionsvärde)  
  

#### Minvärde

Beskrivning: Minimivärdet för det angivna mätvärdet.

Syntax: Minvärde(dimension, mätvärde, filterDimensionsvärde)  
  

#### ProcentuellSkillnad

Beskrivning: Den procentuella skillnaden i mätvärden mellan de två angivna dimensionsvärdena.

Syntax: ProcentuellSkillnad(dimension, mätvärde, förstaDimensionsvärde, andraDimensionsvärde, filterDimensionsvärde)  
  

#### ProcentAvHelheten

Beskrivning: Mätvärdesprocentandelen för ett visst dimensionsvärde över de sammanlagda mätvärdena för den dimensionen.

Syntax: ProcentAvHelheten(dimension, mätvärde, dimensionsvärde, filterDimensionsvärde)  
  

#### Periodetikett

Beskrivning: Namnet på den n:e perioden i serien, som börjar vid 1.

Syntax: Periodetikett(index)  
  

#### NyastePeriodetikett

Beskrivning: Namnet på den n:e perioden i serien, som börjar vid den nyaste och räknar bakåt.

Syntax: NyastePeriodetikett(index)  
  

#### Periodvärde

Beskrivning: Värdet på det angivna mätvärdet vid den n:e perioden i serien, som börjar vid 1.

Syntax: Periodvärde(mätvärde, index, filterDimensionsvärde)  
  

#### NyastePeriodvärde

Beskrivning: Värdet på det angivna mätvärdet vid den n:e perioden i serien, som börjar vid den nyaste och räknar bakåt.

Syntax: NyastePeriodvärde(mätvärde, index)  
  

#### Intervall

Beskrivning: Skillnaden mellan max- och minimivärden för det angivna mätvärdet.

Syntax: Intervall(dimension, mätvärde, filterDimensionsvärde)  
  

#### EtikettFörStigandeOrdning

Beskrivning: Entitetsnamnet för det angivna mätvärdet sorterat i fallande ordning vid den angivna rankningen (börjar med 1).

Syntax: EtikettFörStigandeOrdning(mätvärde, rankning, dimension, filterDimensionsvärde)  
  

#### VärdeFörStigandeOrdning

Beskrivning: Värdet på det angivna mätvärdet sorterat i stigande ordning vid den angivna rankningen (börjar med 1).

Syntax: VärdeFörStigandeOrdning(mätvärde, rankning, dimension, filterDimensionsvärde)  
  

#### EtikettFörFallandeOrdning

Beskrivning: Entitetsnamnet för det angivna mätvärdet sorterat i fallande ordning vid den angivna rankningen (börjar med 1).

Syntax: EtikettFörFallandeOrdning(mätvärde, rankning, dimension, filterDimensionsvärde)  
  

#### VärdeFörFallandeOrdning

Beskrivning: Värdet på det angivna mätvärdet sorterat i fallande ordning vid den angivna rangordningen (börjar med 1).

Syntax: VärdeFörFallandeOrdning(mätvärde, rankning, dimension, filterDimensionsvärde)  
  

#### Startetikett

Beskrivning: Namnet på den första perioden i serien.

Syntax: Startetikett()  
  

#### Startvärde

Beskrivning: Värdet vid den första perioden i serien för det angivna mätvärdet.

Syntax: Startvärde(mätvärde, filterDimensionsvärde)  
  

#### SkillnadMellanStartOchMål

Beskrivning: Skillnaden mellan värdena för den första och sista perioden i den angivna serien.

Syntax: SkillnadMellanStartOchMål(mätvärde, filterDimensionsvärde)  
  

#### ProcentuellSkillnadMellanStartOchMål

Beskrivning: Den procentuella skillnaden mellan värdena för den första och sista perioden i den angivna serien.

Syntax: ProcentuellSkillnadMellanStartOchMål(mätvärde, filterDimensionsvärde)  
  

#### Stdavv

Beskrivning: Standardavvikelsens värde för det angivna mätvärdet.

Syntax: Stdavv(dimension, mätvärde, filterDimensionsvärde)  
  

#### Summa

Beskrivning: Summan av mätvärdena för de två angivna dimensionsvärdena.

Syntax: Summa(dimension, mätvärde, förstaDimensionsvärde, andraDimensionsvärde, filterDimensionsvärde)  
  

#### Totalsumma

Beskrivning: Summan av det totala värdet för det angivna mätvärdet.

Syntax: Totalsumma(dimension, mätvärde, filterDimensionsvärde)  
  

#### Värde

Beskrivning: Metriskt värde för en given dimension, mätvärde och dimensionsvärde.

Syntax: Värde(dimension, mätvärde, dimensionsvärde, filterDimensionsvärde)  
  

#### Z-poäng

Beskrivning: Z-poängen för det angivna mätvärdet.

Syntax: Z-poäng(dimension, mätvärde, förstaDimensionsvärde, filterDimensionsvärde)