---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: eaf8da881cf4713234b0431ebed305f179c2f1f5587073c02ec080040b7cdca3
title: Licensieringsöversikt
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/license_server_overview.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/license_server_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 568221b43422928c2834749d2bea8e918b9d3d63f7a5e76436a58206a6f4bd78
description: Overview of Tableau Server licensing, activation, and deactivation.
---
[Hoppa till huvudinnehåll](#main-content)

# Licensieringsöversikt

Tableau-portaladministratören är en viktig administrativ roll i en Tableau Server-driftsättning. Portaladministratören hanterar licensiering och associerade nycklar för Tableau-driftsättningen. Som portaladministratör är det första du ska göra att köpa licenser på [Tableaus kundportal](http://customer.tableausoftware.com/). När du köper licenser returnerar portalen motsvarande produktnycklar. Om du vill förnya en licens går du till webbsidan för [Tableau-förnyelse](https://www.tableau.com/sv-se/support/renew).

Tableau har ett flertal produkter (Desktop, Server, Prep Builder med mera). För var och en av Tableaus produkter måste du aktivera licenser genom att uppdatera Tableau-programmet med de produktnycklar som köpts och lagras på Tableaus kundportal. Som administratör med ansvar för att aktivera Tableau-licenser är det viktigt att du förstår sambandet mellan licenser och nycklar. Läs mer i [Förstå licensmodeller och produktnycklar](https://help.tableau.com/current/server-linux/sv-se/license_product_keys.htm).

## Aktivering

Aktivering är processen för att ladda upp och spara Tableau-produktnycklar till Tableau Server. Du utför denna åtgärd med Tableau Services Manager (TSM). TSM är ett verktyg som gör ändringar i det lokala operativsystemet och filsystemet och därför kräver administrativ åtkomst till den lokala datorn. En TSM-administratör måste ha annan behörighet och åtkomst än en Tableau Server-administratör, vilket är den administrativa rollen för den dagliga driften av Tableau Server-uppgifter, till exempel att lägga till användare, platser och hantera projekt och behörigheter. Läs [Administrativa roller](https://help.tableau.com/current/server-linux/sv-se/admin.htm#Admin) om du vill ha mer information om olika administrativa roller i Tableau Server.

Följande ämnen beskriver hur du ansluter till TSM:

- [Logga in på webbgränssnittet för Tableau Services Manager](https://help.tableau.com/current/server-linux/sv-se/sign_in_tsm.htm)
- [tsm-kommandoradsreferens](https://help.tableau.com/current/server-linux/sv-se/tsm.htm)

### Onlineaktivering

Om din Tableau Server-installation kan kommunicera med internet rekommenderar vi att du använder standardmetoden för onlineaktivering.

- Information om hur du aktiverar under installationsprocessen finns i [Aktivera och registrera Tableau Server](https://help.tableau.com/current/server-linux/sv-se/activate.htm).
- Information om hur du aktiverar produktnycklar efter att du har uppdaterat din prenumeration finns i [Uppdatera produktnyckelns förfallodatum och attribut](https://help.tableau.com/current/server-linux/sv-se/license_refresh.htm).
- Information om hur du aktivera produktnycklar efter att du har lagt till köpta nya funktioner eller användarlicenser finns i [Lägg till kapacitet i Tableau Server](https://help.tableau.com/current/server-linux/sv-se/capacity_add.htm).

### Offlineaktivering

Om Tableau Server körs i en offlinemiljö där det inte går att komma åt Tableaus licensservrar på internet måste du aktivera licenser enligt processen för offlineaktivering för Tableau:

- Du kan läsa mer om hur du aktiverar offline i [Aktivera Tableau Server offline](https://help.tableau.com/current/server-linux/sv-se/activate_off.htm).
- Information om hur du inaktiverar en produktnyckel som du har aktiverat med hjälp av offlineaktivering finns i [Inaktivera Tableau Server offline](https://help.tableau.com/current/server-linux/sv-se/deactivate_off.htm).

### Förlorad aktivering

I vissa fall kan licensaktiveringar misslyckas efter att licensen har aktiverats. Dessa fel kan uppstå på grund av anslutningsfel med lokala processer eller när en förändring har skett med konfiguration av VM eller maskinvara. Till exempel proxyändringar, portblockering, nätverksändringar eller ändring av maskinvara kan orsaka att aktiveringen av licensen misslyckas. Om Tableau Server inte kan verifiera licensen kan åtgärden avbrytas och servern kommer att vara i ett ”olicensierat” tillstånd.

Om du vill visa produktnycklarna och tillståndet för Tableau Server-licensen kör du `tsm licenses list` och `tsm status -v`.

Beroende på produktnyckeln som inte är verifierad kan Tableau Server fungera i ett begränsat tillstånd tills produktnyckeln är i ett giltigt tillstånd. Se [Felsök licensiering](https://help.tableau.com/current/server-linux/sv-se/unlicensed.htm).

### Inaktivera

Du kan aktivera samma produktnyckel för Tableau Server i upp till tre miljöer. Detta gör det möjligt för dig att testa Tableau Server (t.ex. i begränsat läge eller QA-miljöer), liksom att använda Tableau i produktionen. För att maximera dina aktiveringar bör du inaktivera din produktnyckel när du tar bort Tableau Server från en dator eller stänger av en VM om du inte installerar om Tableau på samma dator. Genom att göra detta kan du använda aktiveringen på en annan dator. Om du till exempel flyttar Tableau Server från en dator till en annan inaktiverar du produktnyckeln och tar sedan bort Tableau från den ursprungliga datorn. När du installerar Tableau på den nya datorn kan du aktivera nyckeln där utan att det orsakar någon konflikt. Om du tar bort Tableau Server för att installera om den på samma dator behöver du inte inaktivera nyckeln. Tableau kommer att använda nyckeln när den återinstalleras om inte ett utplåningskommando utfördes med alternativet ”- l”

Se [Inaktivera produktnycklar](https://help.tableau.com/current/server-linux/sv-se/license_deactivate.htm).

### Tableau Server-licensiering och virtuella datorer (VM)

Om du kör Tableau Server på virtuella datorer, antingen lokalt eller i molnet, bör du vara medveten om risken för komplikationer när det gäller licensieringen. Om du bara uppgraderar Tableau Server på den virtuella datorn behöver du inte vidta några extra åtgärder angående licensieringen. Om du planerar att klona den virtuella datorn för att skapa en ny produktions- eller testmiljö att uppgradera, så måste du inaktivera alla Tableau Server-licenser innan du klonar. Om du inte gör detta kan den nya virtuella datormiljön få en obetrodd licens och alla försök att uppgradera kommer att misslyckas. Du kan även komma upp i det maximala antalet aktiveringar för licenser när du försöker aktivera produktnycklarna på den nya VM.

Om du vill undvika problem med licensiering på virtuella datorer, så inaktivera alla Tableau-licenser innan du klonar en virtuell dator eller låter den stängas av permanent.

## Inloggningsbaserad licenshantering

Inloggningsbaserad licenshantering hjälper dig att hantera licensiering för användare med Creator-roller på Tableau Server och Tableau Cloud. Användare med rollerna Explorer eller Viewer kan inte använda den här funktionen. Om du använder rollbaserade prenumerationer med Tableau Server eller Tableau Cloud kan du förenkla din licenshantering med hjälp av inloggningsbaserad licenshantering och eliminera separata produktnycklar för Tableau Desktop och Tableau Prep Builder. Du behöver bara hantera en eller flera produktnycklar för lokala Tableau Server eller, som i fallet med Tableau Cloud, så behöver du inte hantera några produktnycklar alls.

Se [Inloggningsbaserad licenshantering](https://help.tableau.com/current/server-linux/sv-se/license_lblm.htm).

## Lägga till användare

Alla användare som har åtkomst till resurser på Tableau Server måste ha licens.

- Information om användarroller och licensiering finns i [Förstå licensmodeller och produktnycklar](https://help.tableau.com/current/server-linux/sv-se/license_product_keys.htm).
- Information om hur du lägger till användare finns i [Lägga till användare på Tableau Server](https://help.tableau.com/current/server-linux/sv-se/users_add.htm).
- Information om hur du aktiverar produktnycklar efter att du har lagt till köpta nya användarlicenser finns i [Lägg till kapacitet i Tableau Server](https://help.tableau.com/current/server-linux/sv-se/capacity_add.htm).