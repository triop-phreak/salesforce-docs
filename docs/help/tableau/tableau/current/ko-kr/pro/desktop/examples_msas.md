---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d1b353e3602f4048950918ba95467a3ef7479c5a937c1b97b0171ffdca101df4
title: Microsoft Analysis Services
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/pro/desktop/examples_msas.md
canonical_url: https://help.tableau.com/current/pro/desktop/ko-kr/examples_msas.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 041b898ca1dfbe250a2ade4e69c1088a33c589aee6a122fd302f7c92ad37d6b4
description: Connect Tableau to a Microsoft Analysis Services database and set up the data source.
products:
  - Tableau Desktop
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Microsoft Analysis Services

이 항목에서는 Tableau를 Microsoft Analysis Services 데이터베이스에 연결하고 데이터 원본을 설정하는 방법에 대해 설명합니다.

## 시작하기 전에

시작하기 전에 다음과 같은 연결 정보를 수집하십시오.

- 원격 큐브 파일의 경우: 서버 이름 또는 URL(HTTP를 사용하여 서버에 연결하는 경우)
- 로컬 큐브 파일의 경우: 파일 이름
- 인증 방법: Windows 인증 또는 사용자 이름 및 비밀번호

Windows 컴퓨터에 설치된 Tableau Desktop에서 이 커넥터를 사용하십시오.

### 필요한 드라이버

이 커넥터가 데이터베이스와 통신하려면 드라이버가 필요합니다. 컴퓨터에 드라이버가 설치되어 있지 않으면 연결 대화 상자에 드라이버 링크 및 설치 지침을 찾을 수 있는 [드라이버 다운로드](https://www.tableau.com/ko-kr/support/drivers) 페이지에 대한 링크와 함께 메시지가 표시됩니다.

## 연결한 후 데이터 원본 설정

1. Tableau를 시작하고 연결에서 Microsoft SQL Server Analysis Services를 선택합니다. 데이터 연결의 전체 목록을 보려면 서버에 연결 아래에서 자세히를 선택합니다. 그런 후 다음을 수행합니다.
    
    1. 서버에 있는 원격 큐브 파일에 연결할지, 아니면 로컬 큐브 파일에 연결할 것인지를 선택합니다.
        
        원격 큐브 파일에 연결하려면 서버를 선택하고 텍스트 상자에 서버의 이름을 입력합니다. HTTP를 사용하여 서버에 연결하는 경우 URL을 서버 이름으로 입력할 수 있습니다.
        
        로컬 큐브 파일에 연결하려면 로컬 큐브 파일을 선택하고 찾아보기를 선택하여 컴퓨터에서 큐브 파일을 탐색합니다.
    2. 서버에 로그인하는 방법을 선택합니다. Windows 인증을 사용할지, 아니면 특정 사용자 이름과 비밀번호를 사용할지를 지정합니다. 큐브가 비밀번호로 보호되며 Kerberos 환경이 아닌 경우 사용자 이름 및 비밀번호를 입력해야 합니다.
        
        Windows 인증을 사용할지, 아니면 특정 사용자 이름과 비밀번호를 사용할지를 지정합니다.
    3. 로그인을 선택합니다.
        
        연결할 수 없는 경우 자격 증명이 올바른지 확인합니다. 계속 연결할 수 없으면 컴퓨터에서 서버를 찾는 데 문제가 있는 것입니다. 네트워크 관리자나 데이터베이스 관리자에게 도움을 요청하십시오.
2. 데이터 원본 페이지에서 다음을 수행합니다.
    
    1. (선택 사항) 페이지 상단에서 기본 데이터 원본 이름을 선택한 다음 Tableau에서 사용할 고유한 데이터 원본 이름을 입력합니다. 예를 들어 데이터 원본을 사용하는 다른 사용자가 어떤 데이터 원본에 연결해야 하는지를 쉽게 알 수 있는 데이터 원본 명명 규칙을 사용하십시오.
    2. 데이터베이스를 선택합니다.
    3. 데이터베이스에서 큐브를 선택합니다.
    4. 시트 탭을 선택하여 분석을 시작합니다.

## 호환되지 않는 측정값 및 차원

Tableau에서 Microsoft Analysis Services 큐브를 사용하여 뷰를 작성하는 경우 일부 필드가 회색으로 하이라이트되거나 뷰의 필드에 주의 기호와 함께 "이 측정값은 이 뷰에서 하나 이상의 차원과 호환되지 않습니다"라는 메시지가 표시될 수 있습니다. 이러한 일이 발생하는 이유는 뷰에 함께 배치해도 큰 의미가 없는 측정값과 차원이 포함될 수 있기 때문입니다. 예를 들어 Sales Quota 측정값이 있을 수 있습니다. 제품에 매출 할당량이 없는 경우 제품이 포함된 차원에 해당 측정값을 배치하는 것은 의미가 없습니다.

![행 패널의 필드 옆에 표시된 경고 아이콘입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/msas1.png)

Tableau에서는 관련 없는 차원과 측정값을 회색으로 하이라이트하여 의미 있는 방식으로 함께 사용할 수 있는 차원과 측정값의 식별을 도와줍니다. 따라서 앞서 설명한 예제에서 Sales Quota를 선반에 배치하면 제품 차원이 회색으로 하이라이트됩니다. 하이라이트된 차원은 계속 사용할 수 있으며 뷰에 추가할 수 있습니다. 호환되지 않는 측정값을 뷰에 추가하면 해당 측정값에 주의 기호 마크가 생깁니다. 큐브 작업에 대한 자세한 내용은 [큐브 데이터 원본](https://help.tableau.com/current/pro/desktop/ko-kr/cubes.htm)을 참조하십시오.

## 참고 항목

- [데이터 원본 설정](https://help.tableau.com/current/pro/desktop/ko-kr/datasource_prepare.htm) – 이 데이터 원본에 더 많은 데이터를 추가하거나 데이터를 분석할 수 있도록 준비합니다.
- [차트 작성 및 데이터 분석](https://help.tableau.com/current/pro/desktop/ko-kr/design_and_analyze.htm) – 데이터 분석을 시작합니다.