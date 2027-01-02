---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0c89b8e380d794d30fb35d04369d2d229195d48226ab8a57f51c353f678a0fa8
title: Tableau Server 활성화 및 등록
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server/activate.md
canonical_url: https://help.tableau.com/current/server/ko-kr/activate.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b854ecee3df8e8fd2f8db4ff60db91b2c3044396ba2ad337b4c8b1f640584da1
description: Activate and register Tableau Server with a product key to enable it and assign user license levels.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Server 활성화 및 등록

Tableau Server를 사용하려면 먼저 활성화하고 등록해야 합니다.

Tableau Server를 사용하려면 서버를 활성화하고 사용자에게 할당할 수 있는 라이선스 수준 수를 지정하는 제품 키가 하나 이상 필요합니다. [고객 포털](https://customer.tableau.com/)에서 제품 키에 액세스할 수 있습니다.

오프라인 상태인 컴퓨터에서 Tableau Server 제품을 활성화해야 할 경우 [오프라인으로 Tableau Server 활성화](https://help.tableau.com/current/server/ko-kr/activate_off.htm) 항목을 참조하십시오. 기존 Tableau Server 설치 환경에 용량을 추가하기 위해 추가적인 제품 키를 활성화해야 하는 경우 [Tableau Server에 용량 추가](https://help.tableau.com/current/server/ko-kr/capacity_add.htm)를 참조하십시오.

## 필수 요건

이 항목의 절차를 계속 진행하기 전에 [Tableau Server 설치 및 구성](https://help.tableau.com/current/server/ko-kr/install_config_top.htm)에 설명된 다음 필수 요건을 완료하십시오.

- [TSM 설치](https://help.tableau.com/current/server/ko-kr/setup.htm)
- TSM은 8850 포트를 사용합니다. 로컬 방화벽을 실행 중인 경우 8850 포트를 여십시오.
- [정방향 프록시에서 제품 키 작업 구성](https://help.tableau.com/current/server/ko-kr/activate_proxy.htm)

1. Tableau Server를 설치할 컴퓨터가 정방향 프록시를 통해 인터넷에 연결하도록 구성된 경우 계속하기 전에 [정방향 프록시에서 제품 키 작업 구성](https://help.tableau.com/current/server/ko-kr/activate_proxy.htm) 항목의 절차를 따릅니다.
2. [Tableau 서비스 관리자 웹 UI에 로그인](https://help.tableau.com/current/server/ko-kr/sign_in_tsm.htm).
    
    사용하는 계정에는 TSM이 설치된 컴퓨터에 대한 관리 권한이 있어야 합니다.
3. **활성화** 페이지에서 제품 키를 입력하거나 붙여 넣고 **제품 키 활성화**를 클릭합니다.
    
    **참고:** 2023.3.0 이전 버전에서는 평가판 라이선스를 활성화하는 옵션이 표시됩니다. 이 옵션은 버전 2023.3.0부터 사용 중지(제거)되었습니다. Tableau Server 평가판 사용 옵션에 대해 알아보려면 계정 담당자에게 문의하십시오.
    
    제품 키가 활성화되면 **활성화된 제품 키** 아래에 나타납니다.
    
    ![20자 라이선스 제품 키 입력 필드가 있는 Tableau Server 활성화 화면입니다.](/tableau/current/ko-kr/server/ko-kr/Img/install_01_activate.png)
4. 다른 제품 키를 활성화하려면 방금 입력한 키를 타이프 오버하여 새 제품 키를 추가한 다음 제품 키 활성화를 클릭합니다. 제품 키가 활성화되면 활성화된 제품 키 아래에 나타납니다. 완료될 때까지 이 방식으로 제품 키 추가를 계속합니다.
5. 제품 키 활성화를 마쳤으면 다음을 클릭합니다.
    
    **참고:** 활성화한 제품 키에 코어 수가 부족하거나 Viewer(뷰어) 역할 제품 키만 있는 등, 필요한 용량이 없는 경우 Tableau 서비스 관리자에 적용된 라이선스가 부족함 대화 상자가 표시됩니다. 다른 제품 키 활성화를 클릭하여 다른 제품 키를 추가하여 Tableau Server 설치에 대한 용량을 늘리십시오.
    
    ![Tableau Server 배포를 위한 제품 키 활성화가 충분하지 않다는 알림입니다.](/tableau/current/ko-kr/server/ko-kr/Img/install_01_insufficient_product_keys.png)
6. 등록 페이지에서 필드에 정보를 입력하고 등록을 클릭합니다.
    
    ![Tableau Server 활성화 마법사의 등록 단계로, 연락처 정보, 회사 정보 및 지역 세부 정보를 입력하는 데 필요한 필드가 있습니다.](/tableau/current/ko-kr/server/ko-kr/Img/install_02_register.png)

### 정방향 프록시 구성

Tableau Server를 설치할 컴퓨터가 정방향 프록시를 통해 인터넷에 연결하도록 구성된 경우 계속하기 전에 [정방향 프록시에서 제품 키 작업 구성](https://help.tableau.com/current/server/ko-kr/activate_proxy.htm) 항목의 절차를 따릅니다.

### Tableau Server 활성화

프로덕션용으로 사용할 Tableau Server를 활성화하려면 제품 키가 있어야 합니다.

제품 키를 활성화하려면 다음 명령을 실행합니다.

```
tsm licenses activate -k <product key>
```

2주 평가판을 활성화하려면 다음 명령을 실행합니다.

```
tsm licenses activate -t
```

Tableau를 활성화할 수 없는 경우, 예를 들어 다음과 같은 오류가 발생하는 경우:

License Server not available

자세한 내용은 [오프라인으로 Tableau Server 활성화](https://help.tableau.com/current/server/ko-kr/activate_off.htm)를 참조하십시오.

**TSM 명령을 실행할 때 액세스 거부 오류가 발생하면 어떻게 합니까?**

사용하는 계정이 Tableau Server를 설치하는 Windows 컴퓨터의 로컬 관리자 그룹 멤버인지 확인합니다.

### Tableau Server 등록

활성화한 후 Tableau Server를 등록해야 합니다. 이 작업을 수행하려면 등록 파일을 만든 후 `tsm register` 명령의 옵션으로 해당 파일을 전달합니다.

1. 다음 명령을 실행하여 편집 가능한 템플릿을 생성합니다.
    
    `tsm register --template > /path/to/<registration_file>.json`
2. 템플릿 파일을 편집하여 완료된 등록 파일을 만듭니다.
    
    다음은 필요한 형식으로 만들어진 등록 파일의 예입니다.
    
    ```
    {
        "first_name" : "Andrew",
        "last_name" : "Smith",
        "phone" : "311-555-2368",
        "email" : "andrew.smith@mycompany.com",
        "company" : "My Company",
        "industry" : "Finance",
        "company_employees" : "500",			
        "department" : "Engineering",
        "title" : "Senior Manager",
        "city" : "Kirkland",
        "state" : "WA",
        "zip" : "98034",
        "country" : "United States",
        "opt_in" : "false",
        "eula" : "accept"
    }
    ```
    
    **참고:**
    
    - `opt_in` 필드는 Tableau의 마케팅 정보 수신에 대한 기본 설정을 나타냅니다. 대부분의 국가에서 기본값은 `false`입니다. 국가별 법률이 이 필드의 기본값에 영향을 줄 수 있습니다. 자세한 내용은 Salesforce 웹 사이트에서 [개인정보 취급방침(영문)](https://www.salesforce.com/ap/company/privacy/)을 참조하십시오.
    - `eula` 필드는 EULA(최종 사용자 사용권 계약)에 동의함을 확인합니다. 기본값은 `accept`입니다. Tableau Server를 사용하려면 EULA에 동의해야 합니다. 동의하지 않으면 Tableau Server를 실행할 수 없습니다.
3. 파일의 변경 내용을 저장한 후 `--file` 옵션을 사용하여 전달하고 Tableau Server를 등록합니다.
    
    `tsm register --file /path/to/<registration_file>.json`
    
    예를 들면 다음과 같습니다.
    
    `tsm register --file C:\Users\mwatson\Documents\tableau-reg-file.json`

Data Management 또는 Advanced Management에 대한 제품 키가 있는 경우 추가 기능을 사용하려면 이 키를 활성화해야 합니다. 이러한 라이선스의 제품 키는 서버에서 하나 이상의 용량 제품 키를 활성화한 후에만 활성화해야 합니다.

- Tableau Data Management의 라이선스 정보는 [Data Management 라이선스](https://help.tableau.com/current/server/ko-kr/dm_license.htm)를 참조하십시오.
- Tableau Advanced Management의 라이선스 정보에 대해서는 [Tableau Server의 Tableau Advanced Management 정보](https://help.tableau.com/current/server/ko-kr/itm_intro.htm)를 참조하십시오.

## 다음 단계

- [초기 노드 설정 구성](https://help.tableau.com/current/server/ko-kr/config_general.htm)

## 이 섹션의 다른 문서