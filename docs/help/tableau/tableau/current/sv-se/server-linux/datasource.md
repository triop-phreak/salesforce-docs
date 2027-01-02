---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d0ec7c5ccd7131ea9624b44a6868fec1570312d15a4249d88f86a65e84b8a09d
title: Tableau Server-datakällor
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/datasource.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/datasource.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ee129419cc6bd8ea02e9da9550c883eca97ad8fadadccfdcce9e7b3d501c05ff
description: Manage published data sources on Tableau Server so users can share and reuse data.
---
[Hoppa till huvudinnehåll](#main-content)

# Tableau Server-datakällor

När dina Tableau-användare vill dela dataanslutningar som de har definierat kan de publicera datakällor till.Tableau Server När en datakälla publiceras på servern kan andra användare ansluta till den från sina egna arbetsböcker. När data i datakällan Tableau uppdateras kommer alla arbetsböcker som ansluter till den att ändras.

Letar du efter Tableau Server i Windows? Läs mer i [Tableau Server-datakällor](https://help.tableau.com/current/server/sv-se/datasource.htm "Öppnar avsnittet på en ny webbläsarflik").

En Tableau Server\-datakälla består av metadata som beskriver följande:

- **Anslutningsinformation**: Definierar om data finns i en livedatabas eller ett extrakt, och vilka av dessa data som ska föras in i Tableau.
- **Anpassning och rensning**: Innehåller information som underlättar effektiv användning av data. Till exempel beräkningar, uppsättningar, grupper, klasser, parametrar, anpassad fältformatering och så vidare.
- **Instruktioner för dataåtkomst och uppdatering**: Inkluderar platsen för den underliggande databasservern (oavsett om den finns på plats eller i molnet), nätverkssökvägar för filbaserade data, säkerhetsinformation såsom inloggningsuppgifter eller åtkomsttoken och relaterad information.

Med Tableaus datakällor får du som administratör ett flertal fördelar, men det blir också enklare för användarna att få enhetliga och tillförlitliga data. Eftersom flera arbetsböcker kan ansluta till en datakälla kan du minimera spridningen av datakällor och spara lagringsutrymme och behandlingstid. När någon laddar ner en arbetsbok som ansluter till en Tableau-datakälla med en extraktanslutning blir extraktet kvar på servern, vilket minskar nätverkstrafiken. Slutligen, om en anslutning kräver en databasdrivrutin, behöver du installera och underhålla drivrutinen endast på servern, istället för på varje användares dator. Om du använder Tableau Cloud är alla drivrutiner som stöds tillgängliga för datakällor som publiceras på din plats.

## Hantera datakällor

Du kan utföra vissa eller alla hanteringsuppgifter på en datakälla om du har en av följande åtkomstnivåer:

- Plats- eller serveradministratör
- Projektledare eller ägare av projektet där datakällan publiceras
    
    Fullständig projektledartillgång är endast tillgänglig med vissa platsroller. Mer information finns i [Administration på projektnivå](https://help.tableau.com/current/server-linux/sv-se/projects.htm#project-admin).
- Datakällans ägare

Om du inte är plats- eller serveradministratör kanske du inte har tillgång till alla hanteringsuppgifter. Om menyn Behörigheter till exempel inte är tillgänglig är projektbehörigheterna förmodligen låsta, vilket innebär att det inte går att ange behörigheter för enskilda arbetsböcker och datakällor.

**Tips:** Det är bäst att utse en person eller ett team som hanterar alla datakällor som publiceras till ett projekt eller till hela platsen, så att alla datakällor kan underhållas enligt samma riktlinjer.

Gör följande för att utföra de hanteringsuppgifter som du har tillgång till:

1. Logga in på platsen och på fliken Innehåll väljer du sedan Utforska > Datakällor.
2. I en datakälla väljer du menyn Åtgärder (…).
    
    ![](/tableau/current/sv-se/server-linux/sv-se/Img/data_source_actions_server.png)

- Ny arbetsbok eller Ladda ner: Skapa en ny arbetsbok i webbläsarmiljön som ansluter till denna datakälla. Eller ladda ner datakällan för att använda lokalt.
- **Tagg:** Lägg till eller ta bort nyckelordstaggar. Taggar kan innehålla ett enda ord eller flera ord, avgränsade med ett kommatecken.
- Flytta: Flytta en datakälla från ett projekt till ett annat. Detta kräver specifika inställningar för varje projekt. För information, se [Krav för att flytta resurser](https://help.tableau.com/current/server-linux/sv-se/projects_add.htm#move-perms).
- **Behörigheter:** Visa eller uppdatera behörigheter som anger vilka användare eller grupper som kan ansluta till, ändra eller ladda ner datakällan. Om den här åtgärden inte är tillgänglig kan projektbehörigheterna vara låsta, och då är det bara projektledaren eller administratören som kan ändra behörigheterna.
- **Ändra ägare:** Att göra någon till ägare ger dem fullständig tillgång till den.
- **Uppdatera exktrakt:** Om en datakälla innehåller ett extrakt kan du tilldela extraktet till ett uppdateringsschema.
    
    Mer information finns i [Uppdatera data enligt ett schema](https://help.tableau.com/current/server-linux/sv-se/schedule_add.htm).
- **Visa datakällans revisionshistorik**
- **Ta bort:** Om du tar bort en datakälla påverkas arbetsböcker som ansluter till datakällan. Innan du tar bort en datakälla kontrollerar du att det inte finns några arbetsböcker som ansluter till datakällan eller så redigerar du arbetsböckerna så att de använder en annan datakälla.

För datakällor som är proxyanslutningar kan administratörer hålla sig informerade om hur användare autentiserar till databasen och om rätt drivrutiner har installerats. Mer information finns i [Databasdrivrutiner](https://help.tableau.com/current/server-linux/sv-se/dbdriver.htm) och [Datasäkerhet](https://help.tableau.com/current/server-linux/sv-se/security_data.htm).

## restriktioner

Publicerade datakällor fungerar ofta som utvalda och tillförlitliga datakällor. Därför finns det begränsningar för hur de kan ändras och användas.

Alias och beräkningar kan inte redigeras.

- Nya alias kan inte heller skapas. Fält kan dupliceras och kopian kan bli alias.
- Nya beräkningar kan skapas. Befintlig beräkning kan också kopieras och kopian kan redigeras.

Relationer och kopplingar kan inte redigeras.

Publicerade datakällor kan inte användas i kopplingar eller relationer.

- Använd kombinationer om du behöver kombinera publicerade datakällor.