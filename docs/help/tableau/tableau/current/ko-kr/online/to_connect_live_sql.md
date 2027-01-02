---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 47751c52e0caa95568143c98d8234277d0e5c48b3a48f483582d456651f22dc6
title: "Tableau Cloud: 클라우드에서 SQL 기반 데이터에 대한 라이브 연결 허용"
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/to_connect_live_sql.md
canonical_url: https://help.tableau.com/current/online/ko-kr/to_connect_live_sql.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 65a5aa991a519ffbd96317c1459b3390f3dc17533eab5702ccf24662d78f94bb
description: Allow live connections to SQL-based cloud data on Tableau Cloud.
products:
  - Tableau Cloud
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 클라우드 플랫폼에서 호스팅되는 데이터에 대한 라이브 연결 허용

Tableau Cloud 통합 문서의 기초가 되는 데이터를 관리하는 데는 다양한 옵션이 있습니다. 비즈니스 요구 사항에 따라 데이터를 최신 상태로 유지하는 방법을 선택할 수 있습니다. 데이터 원본에 따라 라이브 연결을 활용하거나 추출을 만들고 추출 일정을 정의하여 데이터를 최신 상태로 유지할 수 있습니다. 또한 자격 증명을 내장하거나, 사용자가 콘텐츠에 연결하는 뷰를 열 경우 데이터에 액세스하기 위한 자격 증명을 입력하도록 할 수 있습니다.

클라우드 플랫폼에서 관계형 데이터를 유지하는 경우 Tableau Cloud에 통합 문서 및 데이터 원본을 게시할 때 해당 데이터에 대한 라이브 연결을 사용할 수 있습니다. 라이브 연결을 사용하는 경우 데이터의 정적 추출을 게시할 필요가 없습니다.

## 암호화된 연결 사용

기초 데이터 원본에서 SSL을 사용하여 연결을 암호화하는 것은 선택 사항입니다. Tableau Desktop에서 연결을 만들 때 호스팅되는 SQL 데이터에 대한 연결에 SSL 암호화를 사용하도록 설정할 수 있습니다. 암호화된 연결을 사용하려면 다음 단계를 완료합니다.

> [!TIP]
> 
> **팁:** Tableau Cloud가 데이터 공급자의 인증 목록(허용 목록)에 있는지 확인합니다.

1. Tableau Desktop에서 데이터에 연결합니다.
2. 서버 연결 대화 상자에서 SSL 필요 확인란을 선택합니다.
3. PostgreSQL, SQL Server 호환 연결 및 데이터 원본에 인증서를 포함하는 옵션이 없는 기타 연결의 경우 확인을 클릭하여 마칩니다.
    
    일부 호환 연결의 경우 SSL 필요 확인란 아래에 연결된 텍스트가 나타납니다. 이것은 자체 서명된 인증서 등과 같은 대체 인증서 파일을 지정하여 사용할 수 있다는 의미입니다.
4. (선택 사항) 자체 서명된 인증서나 기타 사용자 지정 인증서를 사용하여 SSL을 통해 이 데이터에 연결합니다.
    
    1. 나타나는 링크 텍스트를 선택합니다.
        
        ![](/tableau/current/ko-kr/online/ko-kr/Img/to_connect_live_sql1.png)
    2. SSL 인증서 구성 및 사용 대화 상자에서 인증서의 **.pem** 파일을 지정합니다.
        
        예를 들어 Amazon RDS에서 호스팅되는 데이터에 대한 MySQL 연결의 경우 [이 주소](https://rds.amazonaws.com/doc/mysql-ssl-ca-cert.pem)에서 Amazon의 자체 서명 인증서 파일을 가리킬 수 있습니다.

### 신뢰할 수 없는 인증서

자체 서명 인증서 또는 회사의 내부 CA에서 서명한 인증서와 같이 Tableau Cloud에서 신뢰하지 않는 인증서를 사용하는 경우 Tableau Cloud에서 연결할 때 문제가 발생할 수 있습니다. 이 경우 다음 해결 방법 중 하나를 시도해 보십시오.

- 커넥터가 사용자 지정 인증서를 포함하는 것을 허용하는 경우 해당 인증서를 사용합니다. (이것은 이전 섹션에서 사용한 방법임)
- 신뢰할 수 있는 공용 CA에서 서명한 새 데이터베이스 인증서를 가져옵니다.
- Tableau의 연결 프록시인 [Tableau Bridge](https://help.tableau.com/current/online/ko-kr/to_sync_local_data.htm)를 사용합니다. TDC 파일 또는 속성 파일을 사용하거나 Windows 시스템 신뢰 저장소에 인증서를 설치하여 Bridge 실행 컴퓨터에서 인증서를 신뢰하도록 구성할 수 있습니다.

### 지원되는 커넥터

지원되는 커넥터의 목록은 [Creator: 웹에서 데이터에 연결](https://help.tableau.com/current/online/ko-kr/creator_connect.htm#connector_list) 항목에서 “Tableau Cloud” 탭을 참조하십시오.

커넥터별로 지원되는 기능에 대한 자세한 내용은 Tableau 사용자 도움말의 [지원되는 커넥터](https://help.tableau.com/current/pro/desktop/ko-kr/exampleconnections_overview.htm) 섹션에서 특정 커넥터 항목을 참조하십시오.

**참고**: 이 목록의 모든 커넥터가 Tableau Prep Conductor에서 지원되는 것은 아닙니다. 지원되는 커넥터 목록을 보려면 Tableau Prep Builder를 열고 연결 패널을 확장하십시오.

## 참고 항목

- Tableau 도움말의 [커넥터 예제](https://help.tableau.com/current/pro/desktop/ko-kr/help.htm#exampleconnections_overview.htm)