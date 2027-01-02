---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 46e0c3d9e70d9dbbd78b8b8f930372b909eee8a2a45ecb316bbc1d53a8537bff
title: Tableau Server에 용량 추가
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server/capacity_add.md
canonical_url: https://help.tableau.com/current/server/ko-kr/capacity_add.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 95f71767413976aa48066efe24087bb28cf73fc6b8115eab22b2cc9b5910f006
description: Add user or core capacity to Tableau Server by activating a new product key with existing keys.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Server에 용량 추가

사용자 수(사용자 기반 라이선스인 경우) 또는 코어 수(코어 기반 라이선스인 경우)를 늘릴 수 있도록 만들려면 Tableau Server 설치 환경에 용량을 추가해야 할 수 있습니다.

Tableau에서는 기존 Tableau Server 설치 환경에 용량을 추가하는 새로운 제품 키를 제공합니다. 결합된 라이선스 용량을 얻으려면 이 키를 활성화한 후 기존 제품 키와 함께 사용해야 합니다. 각 기능(예: "Data Management") 및 라이선스 유형(예: "Explorer")에 키가 필요합니다. 키와 라이선스 간의 관계에 대한 자세한 내용은 [tsm licenses list](https://help.tableau.com/current/server/ko-kr/cli_licenses_tsm.htm#TSMLicenseList)를 참조하십시오.

Tableau Server에 제품 키를 추가하려면 아래 단계를 수행합니다.

Tableau Server가 인터넷에 연결되어 있지 않은 경우 오프라인 활성화를 수행해야 합니다. 자세한 내용은 [오프라인으로 Tableau Server 활성화](https://help.tableau.com/current/server/ko-kr/activate_off.htm)를 참조하십시오.

**참고:** Tableau Server 버전 2021.1 이상으로 업그레이드한 경우 용량을 추가할 때 더 이상 Tableau Server를 다시 시작할 필요가 없습니다. 자세한 내용은 [ZDT(Zero Downtime) 라이선싱](https://help.tableau.com/current/server/ko-kr/license_zero_downtime.htm)을 참조하십시오.

1. Tableau Server를 실행 중인 컴퓨터가 정방향 프록시를 통해 인터넷에 연결하도록 구성된 경우 계속하기 전에 [정방향 프록시에서 제품 키 작업 구성](https://help.tableau.com/current/server/ko-kr/activate_proxy.htm) 항목의 절차를 따릅니다.
2. 브라우저에서 TSM을 엽니다.
    
    `https://<tsm-computer-name>:8850`
3. 구성 탭에서 라이선스를 클릭하고 라이선스 활성화를 클릭합니다.
    
    ![Tableau Server 라이선스와 만료 날짜 목록을 표시하는 라이선스 구성 페이지입니다.](/tableau/current/ko-kr/server/ko-kr/Img/licensing.png)
4. 새 제품 키를 입력하거나 붙여 넣고 **활성화**를 클릭합니다.
    
    ![20자리 Tableau Server 제품 키를 입력할 수 있는 필드가 있는 라이선스 활성화 팝업입니다.](/tableau/current/ko-kr/server/ko-kr/Img/license-activate02_tsm.png)
5. 라이선스 활성화 후 Tableau 등록 메시지가 표시될 수 있습니다. 등록 페이지에서 필드에 정보를 입력하고 등록을 클릭합니다.
    
    ![Tableau Server 활성화 마법사의 등록 단계로, 연락처 정보, 회사 정보 및 지역 세부 정보를 입력하는 데 필요한 필드가 있습니다.](/tableau/current/ko-kr/server/ko-kr/Img/install_02_register.png)

1. Tableau Server를 실행 중인 컴퓨터가 정방향 프록시를 통해 인터넷에 연결하도록 구성된 경우 계속하기 전에 [정방향 프록시에서 제품 키 작업 구성](https://help.tableau.com/current/server/ko-kr/activate_proxy.htm) 항목의 절차를 따릅니다.
2. 제품 키를 컴퓨터에 복사합니다.
3. 다음 명령을 실행합니다.
    
    `tsm licenses activate --license-key <license key>`
4. 라이선스를 활성화한 후 Tableau Server를 등록해야 할 수 있습니다. 이 작업을 수행하려면 등록 파일을 만든 후 `tsm register` 명령의 옵션으로 해당 파일을 전달합니다.
    
    1. 다음 명령을 실행하여 편집 가능한 템플릿을 생성합니다.
        
        `tsm register --template > /path/to/<registration_file>.json`
    2. 템플릿 파일을 편집하여 완료된 등록 파일을 만듭니다.
        
        다음은 필요한 형식으로 만들어진 등록 파일의 예입니다.
        
        {
         "zip" : "97403",
         "country" : "USA",
         "city" : "Springfield",
         "last\_name" : "Simpson",
         "industry" : "Energy",
         "eula" : "yes",
         "title" : "Safety Inspection Engineer",
         "phone" : "5558675309",
         "company" : "Example",
         "state" : "OR",
         "department" : "Engineering",
         "first\_name" : "Homer",
         "email" : "homer@example.com"
        }
    3. 파일의 변경 내용을 저장한 후 `--file` 옵션을 사용하여 전달하고 Tableau Server를 등록합니다.
        
        `tsm register --file /path/to/<registration_file>.json`
        
        예를 들면 다음과 같습니다.
        
        `tsm register --file C:\Users\mwatson\Documents\tableau-reg-file.json`