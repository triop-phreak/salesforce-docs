---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 218bc5955b2566ee1846c4ac3e94268b08ca0fe1f2e87f354f5dbf49c93387fa
title: 가장 요구 사항
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server/impers_requ.md
canonical_url: https://help.tableau.com/current/server/ko-kr/impers_requ.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8ac68607a9e88cd6b16ea6c96b4a4353f0066d2970736dd127381a4c845d5aa2
description: Understand the requirements for using SQL Server impersonation in Tableau Server.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 가장 요구 사항

이 기능을 사용하는 데 필요한 사항은 다음과 같습니다.

- **SQL Server 전용 라이브 연결:** 가장은 SQL Server 데이터베이스 버전 2005 이상에 대한 라이브 연결을 포함하는 뷰에만 사용될 수 있습니다.
- **개별 데이터베이스 계정:** 뷰에 액세스하는 각 사용자는 뷰가 연결되는 SQL Server 데이터베이스에서 명시적인 개별 계정을 보유해야 합니다. AD(Active Directory) 그룹의 멤버는 가장할 수 없습니다. 예를 들어 Jane Smith가 AD 그룹인 Sales의 멤버이며 Jane의 데이터베이스 관리자가 이 Sales AD 그룹을 SQL Server 데이터베이스에 추가하는 경우 Jane을 가장할 수 없습니다.
- **일치하는 자격 증명 및 인증 유형:** 각 Tableau 사용자 계정의 자격 증명 및 해당 Tableau 사용자 인증 유형은 SQL Server 데이터베이스에서의 해당 자격 증명 및 인증 유형과 일치해야 합니다. 예를 들어 Jane Smith의 Tableau Server 사용자 계정이 `MyCo\jsmith`인 경우 SQL Server 데이터베이스의 사용자 이름도 `MyCo\jsmith`여야 합니다. SQL Server는 Windows 통합 인증을 사용해야 합니다.
- **SQL Server 필수 요건:** SQL Server에는 데이터 보안 테이블, 데이터 보안을 강화하는 뷰가 있어야 하며 데이터베이스 사용자가 뷰를 사용해야 합니다.
- **SQL IMPERSONATE 계정:** 위의 데이터베이스 사용자에 대한 IMPERSONATE 권한이 있는 SQL Server 데이터베이스 계정이 필요합니다. 이는 sysadmin 역할의 계정 또는 각 개별 사용자 계정에 대한 IMPERSONATE 권한이 부여된 계정입니다([MSDN 문서: EXECUTE AS](http://msdn.microsoft.com/ko-kr/library/ms181362.aspx) 참조). SQL Server 계정은 다음 중 하나여야 합니다.
    
    - Tableau Server '서비스 계정' 서비스 계정. ['서비스 계정' 서비스 계정으로 가장](https://help.tableau.com/current/server/ko-kr/impers_runas.htm) 항목을 참조하십시오.
    - 통합 문서 게시자의 계정. [내장된 SQL 자격 증명으로 가장](https://help.tableau.com/current/server/ko-kr/impers_SQL.htm) 항목을 참조하십시오.