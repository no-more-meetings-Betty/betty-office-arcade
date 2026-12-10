// Original fictional scenarios, bilingual. Each row: question, options, correct index or effects, explanation.
const pair=s=>s.split('|');
const quiz=(s)=>s.trim().split('\n').map(line=>{let [q,a,b,c,k,why]=line.split('~');return {q:pair(q),o:[a,b,c].map(pair),k:+k,why:pair(why)}});
const sim=s=>s.trim().split('\n').map(line=>{let [q,a,b,c,x,y,z]=line.split('~');return {q:pair(q),o:[a,b,c].map(pair),effects:[x,y,z].map(v=>v.split(',').map(Number))}});
const games=[
{id:'detective',icon:'🔎',name:pair('办公室罗生门|The Office Detective'),kind:'quiz',tag:pair('线索推理|Mystery'),intro:pair('虚构案件：Atlas 项目周五未上线。调查记录，别急着找替罪羊。|Fictional case: Atlas missed Friday launch. Follow the evidence, not the blame.'),q:quiz(`周一记录：需求已批准，但附件标为 v2；周三测试用 v1。先查什么？|Monday approval says v2; Wednesday testing used v1. First check?~版本交接记录|Version handoff~谁最晚下班|Who worked latest~会议人数|Meeting size~0~版本不一致是可验证线索。|Version mismatch is verifiable.
周二 10:00 上传 v2，10:05 自动通知失败。谁知道更新？|Tuesday upload 10:00; alert failed 10:05. Who knew?~全组|Everyone~上传者，其他人未知|Uploader; others unknown~测试员必然知道|Tester certainly knew~1~上传不等于收到。|Upload is not receipt.
测试报告写着通过，页脚 v1。它证明什么？|Passing test report footer says v1. What does it prove?~v2 可上线|v2 is ready~系统无风险|No system risk~v1 的测试通过|v1 passed tests~2~证据范围有限。|Evidence has scope.
经理说已通知所有人，聊天记录只有一位收件人。如何处理？|Manager says everyone was told; chat shows one recipient. What now?~查其他通知渠道|Check other channels~认定经理撒谎|Declare a lie~删除记录|Delete record~0~缺失证据不等于故意。|Missing evidence is not intent.
周四风险单写着等待测试，状态却是绿色。最直接的问题？|Thursday risk log awaits testing, status green. Most direct issue?~配色|Color choice~状态与证据不一致|Status contradicts evidence~测试员太慢|Tester too slow~1~状态应反映实际准备度。|Status should reflect readiness.
上线前审批人只见到绿色状态。根因候选？|Approver saw only green status. Candidate cause?~审批人能力|Approver competence~办公室位置|Office location~信息未传递至决策者|Information did not reach approver~2~决策输入存在缺口。|Decision inputs were incomplete.
一封邮件说别担心，但没有确认测试。算证据吗？|Email says don’t worry, no test confirmation. Evidence?~不能证明测试完成|Not proof of testing~足够|Enough~证明失败|Proof of failure~0~安慰不等于验证。|Reassurance is not verification.
谁最适合确认 v2 是否通过？|Who can verify v2 passed?~发起会议的人|Meeting organizer~测试负责人及记录|Test owner and records~邮件抄送最多的人|Most copied person~1~找证据所有者。|Find the evidence owner.
发现通知失败后，哪项措施最有针对性？|After failed alert, which fix fits?~每天开两小时会|Two-hour daily meeting~更换所有成员|Replace everyone~版本确认与接收回执|Version acknowledgment gate~2~修复交接机制。|Repair the handoff.
最终报告最稳妥的结论？|Best final conclusion?~版本交接与状态验证存在缺口|Version handoff and status validation gaps~某人一定不负责|Someone is irresponsible~没有任何问题|Nothing went wrong~0~结论应由现有证据支持。|Conclusions follow evidence.`)},
{id:'calendar',icon:'📅',name:pair('拯救我的 Calendar|Calendar Tetris'),kind:'calendar',tag:pair('时间资源管理|Time management'),intro:pair('你有 8 小时。安排会议与专注工作，兼顾关系和交付。|You have 8 hours. Balance meetings, focus, relationships and delivery.'),stats:pair('剩余时间,交付,关系|Time left,Delivery,Trust'),start:[8,0,5],q:sim(`9点例会，无议题。|9 AM recurring meeting, no agenda.~参加一小时|Attend one hour~索要异步更新|Ask for async update~直接消失|Disappear~ -1,0,1~0,1,0~0,0,-2
关键客户有紧急问题。|A key client has an urgent issue.~立即处理|Handle now~委派并确认回报|Delegate with check-in~推到下周|Push to next week~-2,3,2~-1,2,1~0,-2,-2
同事发来 optional 邀请。|An optional invite arrives.~参加|Attend~询问是否需要你|Ask if needed~拒绝不解释|Decline silently~-1,0,1~0,1,0~0,0,-1
午前需要交报告。|Report due before lunch.~保护两小时|Block two hours~边开会边写|Multitask~延期|Delay~-2,4,0~-1,1,-1~0,-2,-1
团队新人求助。|New teammate needs help.~半小时指导|Coach briefly~发参考材料|Send reference~不回复|Ignore~-1,1,2~0,1,0~0,0,-2
老板邀请临时同步。|Boss requests a sync.~先问需要决定什么|Ask decision needed~无条件参加|Attend immediately~拒绝所有临时会|Reject all~-1,2,1~-2,1,1~0,0,-2
下午跨组会冲突。|Two cross-team meetings overlap.~委派一场|Delegate one~两场都参加一半|Split both~取消两场|Cancel both~-1,2,1~-2,0,0~0,-1,-1
需要复核一个风险。|A risk needs review.~留一小时核实|Reserve an hour~转给适当 owner|Route to owner~假设没事|Assume fine~-1,3,0~0,1,1~0,-3,0
周报还没发。|Weekly report is unsent.~发简短重点|Send concise highlights~制作精美幻灯片|Polish slides~不发|Skip~-1,2,1~-2,1,1~0,-1,0
最后一小时，明天有重要交付。|Final hour; major delivery tomorrow.~安排明日优先级|Plan tomorrow~再开一个无议题会|Join another agenda-less call~保留缓冲|Keep buffer~0,2,0~-1,0,1~0,1,1`)},
{id:'decode',icon:'✉️',name:pair('老板到底什么意思？|Read Between the Lines'),kind:'quiz',tag:pair('黑话解码|Language'),intro:pair('选择最合理的解读，而不是假装能读心。|Pick the most reasonable reading, not mind-reading.'),q:quiz(`Can you help me understand the rationale?~要求解释依据|Explain rationale~一定反对|Definitely opposed~已经批准|Already approved~0~先提供依据，再确认顾虑。|Give rationale, clarify concerns.
Let's take this offline.~必须取消项目|Cancel project~另找时间或渠道讨论|Discuss separately~下班再说|After work~1~通常意味着移出当前讨论。|Move out of current discussion.
Who else needs to be comfortable with this?~谁有空|Who is free~谁最友善|Who is friendly~还有哪些关键方需要认可|Which stakeholders need buy-in~2~关注决策与利益相关方。|Identify stakeholders.
This is a good start.~可能需要进一步完善|May need more work~已经全部完成|Fully finished~肯定不满意|Definitely unhappy~0~问清下一步标准。|Clarify the next standard.
Can we pressure-test the assumptions?~删除假设|Delete assumptions~检验假设的稳健性|Test robustness~给同事施压|Pressure coworkers~1~用反例和证据测试。|Test with counterexamples.
Let's not boil the ocean.~禁止跨组工作|Ban cross-team work~扩大所有范围|Expand scope~缩小范围，先做重点|Narrow scope and prioritize~2~控制范围。|Manage scope.
What would it take to get to green?~明确转绿的条件|Define conditions for green~直接改颜色|Change color~取消汇报|Cancel reporting~0~问行动、资源与时间。|Clarify actions, resources, timing.
I don't want us to surprise leadership.~隐藏坏消息|Hide bad news~提前通报重要风险|Flag important risks early~取消高层会议|Cancel leadership meeting~1~提前沟通而非隐瞒。|Communicate early, not conceal.
Is this a decision or an FYI?~让所有人投票|Make everyone vote~仅仅闲聊|Just chat~澄清此次沟通的目的|Clarify communication purpose~2~信息与决策需要不同准备。|Information and decisions need different preparation.
Let's revisit the sequencing.~重新考虑优先级和顺序|Reconsider ordering~全部推倒重来|Start from scratch~立即上线|Launch now~0~顺序调整不等于取消。|Resequencing is not cancellation.`)},
{id:'animal',icon:'🦊',name:pair('职场动物原型|Office Spirit Animal'),kind:'persona',tag:pair('趣味人格|Personality'),intro:pair('十个奇怪的小场景，找到你的办公室动物搭档。|Ten odd scenarios reveal your office animal archetype.'),types:[['🦉','猫头鹰','Owl'],['🦊','狐狸','Fox'],['🐕','牧羊犬','Shepherd'],['🐈','猫','Cat'],['🐙','章鱼','Octopus'],['🦫','海狸','Beaver']],q:sim(`公司送你一间空房。|You get an empty office.~图书馆|Library~秘密基地|Secret base~公共休息室|Common room~0,3~1,3~2,4
机器吐出一张空白纸。|A machine prints a blank sheet.~画地图|Draw a map~折纸|Fold it~写待办|Write a list~1,0~3,4~5,0
陌生人敲门求助。|A stranger asks for help.~一起找答案|Find answer together~给他一份工具|Give a tool~先问背景|Ask context~2,5~5,3~0,1
办公室下雪了。|It snows inside the office.~研究原因|Investigate~组织打雪仗|Organize snowball fight~找安静角落|Find quiet corner~0,4~2,1~3,0
你得到一把万能钥匙。|You get a universal key.~打开档案室|Open archive~打开工具间|Open workshop~打开天台|Open rooftop~0,1~5,4~3,2
同事送你一本书。|A colleague gives you a book.~读完做笔记|Read and annotate~分享给别人|Share it~拿来垫电脑|Use as laptop stand~0,5~2,4~3,1
一条神秘消息出现。|A mysterious message arrives.~寻找来源|Trace source~问谁也收到|Ask who got it~先完成工作|Finish work first~1,0~2,4~5,3
午餐可以变出任意物品。|Lunch can conjure an object.~罗盘|Compass~工具箱|Toolkit~一张吊床|Hammock~1,0~5,4~3,2
电梯通向未来。|Elevator goes to the future.~看新技术|See technology~看未来同事|Meet future coworkers~看自己在哪|See your own life~4,0~2,1~3,5
最后送你一个按钮。|You receive one last button.~自动修复|Auto-repair~暂停时间|Pause time~让所有人互相理解|Mutual understanding~5,4~3,0~2,1`)},
{id:'ceo',icon:'👑',name:pair('假如你当一天 CEO|CEO for a Day'),kind:'resource',tag:pair('经营模拟|Strategy'),intro:pair('虚构公司，三项资源起始为 10。每个选择有代价。|Fictional company, three resources start at 10. Every choice has trade-offs.'),stats:pair('现金,团队,客户|Cash,Team,Customers'),start:[10,10,10],q:sim(`预算减少。|Budget cut.~冻结招聘|Freeze hiring~削减低价值项目|Cut low-value projects~维持预算|Maintain spending~3,-2,0~2,1,-1~-3,1,1
核心员工想离开。|Key employee may leave.~加薪留人|Retention raise~调整工作范围|Adjust scope~接受离职|Accept departure~-2,3,0~-1,2,1~1,-3,-1
客户要求紧急功能。|Client requests urgent feature.~全力交付|Rush delivery~协商分阶段|Negotiate phases~拒绝|Decline~-3,-2,4~-1,0,2~1,1,-3
系统出现故障。|System failure.~投入修复|Fund repair~有限降级|Degrade gracefully~等待|Wait~-3,1,3~-1,0,1~1,-2,-4
董事会要求增长。|Board demands growth.~扩大营销|Expand marketing~专注留存|Focus on retention~削价促销|Discount heavily~-3,0,3~1,1,1~-2,-1,3
团队加班严重。|Team is overworked.~减少范围|Reduce scope~招临时支援|Hire temp support~继续加班|Keep overtime~1,3,-1~-3,3,1~1,-4,1
竞争对手推出新品。|Rival launches a product.~跟进所有功能|Copy all features~访谈客户|Interview customers~维持原计划|Stay course~-4,-1,2~-1,1,2~1,0,-1
发现低效流程。|Inefficient process found.~自动化投资|Invest in automation~小规模试点|Pilot~忽略|Ignore~-2,2,1~-1,1,1~0,-2,-1
重要供应商涨价。|Supplier raises price.~谈判长期合同|Negotiate contract~更换供应商|Switch supplier~接受涨价|Accept increase~2,0,0~1,-2,-1~-2,0,1
年末有额外利润。|Year-end surplus.~补充储备|Build reserves~奖励员工|Reward team~改善服务|Improve service~4,0,0~-2,4,1~-2,1,4`)},
{id:'eq',icon:'💬',name:pair('职场情商挑战|Corporate EQ Challenge'),kind:'resource',tag:pair('沟通模拟|Communication'),intro:pair('每个回应都会改变清晰度、信任与边界。没有万能话术。|Every response affects clarity, trust and boundaries. No universal script.'),stats:pair('清晰度,信任,边界|Clarity,Trust,Boundaries'),start:[8,8,8],q:sim(`同事当众把你的贡献说成自己的。|A colleague claims your work publicly.~补充事实和分工|Clarify contributions~私下沟通|Speak privately~当众指责|Accuse publicly~3,0,2~1,2,1~1,-3,2
老板给出不现实期限。|Boss gives unrealistic deadline.~提出范围取舍|Offer scope trade-off~答应再加班|Agree and work late~只说不可能|Say impossible~3,1,2~0,1,-3~1,-2,2
组员公开反对你。|Teammate disagrees publicly.~请解释依据|Ask for rationale~会后讨论|Discuss later~立刻压制|Shut it down~2,3,0~1,1,1~0,-3,1
两组互相甩锅。|Two teams blame each other.~列出事实与责任|Map facts and ownership~替双方做完|Do both jobs~站队|Pick a side~3,1,2~1,1,-3~0,-3,1
收到只有 Hi 的消息。|You receive only Hi.~问需要什么|Ask what they need~立即打电话|Call immediately~有空再回|Reply when free~1,1,1~0,1,-2~0,0,2
有人打断你的发言。|Someone interrupts you.~请让我说完|Ask to finish~稍后补充|Add later~提高音量|Raise voice~2,0,3~1,1,0~1,-3,1
老板批评你的汇报。|Boss criticizes your update.~问具体改进标准|Ask for specific standard~解释所有背景|Explain all context~不再发言|Stop speaking~3,2,1~1,-1,0~-2,-1,-2
同事私下分享传闻。|Colleague shares rumor.~区分事实与猜测|Separate facts and guesses~倾听但不转发|Listen, don't spread~转发给好友|Forward to friends~2,0,2~0,2,1~-2,-2,-1
别人要求接下额外任务。|Someone requests extra work.~说明现有优先级|Explain priorities~直接接受|Accept immediately~不解释拒绝|Decline without context~3,1,2~0,1,-3~0,-2,2
高层要求立即决定。|Executive asks for immediate decision.~明确依据与风险|State evidence and risks~提出短时核实|Request quick verification~猜一个答案|Guess~3,1,1~2,0,2~-3,-2,0`)},
{id:'escape',icon:'🔐',name:pair('逃离办公室|Escape the Office'),kind:'escape',tag:pair('限时解谜|Timed puzzles'),intro:pair('虚构密室，90秒破解十道逻辑题。错误会损失5秒；超时可继续练习。|Fictional escape room: solve ten puzzles in 90 seconds. Errors cost five seconds; practice continues after timeout.'),q:quiz(`门锁数字：2, 4, 8, 16, ?|Lock sequence: 2, 4, 8, 16, ?~24~30~32~2~每次翻倍。|Double each time.
三封邮件只有一封标为最终版：A写草稿，B写FINAL，C写旧版。|One final email: A draft, B FINAL, C old.~A~B~C~1~B 的标签符合。|B matches the label.
会议从4:15开始，45分钟后结束。|Meeting starts 4:15, lasts 45 minutes.~5:00~4:50~5:15~0~4:15 加45分钟。|Add 45 minutes.
字母锁：A,C,E,G, ?|Letter lock: A,C,E,G, ?~H~I~J~1~隔一个字母。|Skip one letter.
三人中只有 Mia 有钥匙，Mia 给了 Leo。现在谁有钥匙？|Only Mia had a key; she gave it to Leo. Who has it?~Mia~其他人|Someone else~Leo~2~钥匙已经转交。|Key was transferred.
密码是 3×7−2。|Code is 3×7−2.~19~17~21~0~21 减 2。|21 minus 2.
日历显示周一之后三天。|Calendar says three days after Monday.~周三|Wednesday~周四|Thursday~周五|Friday~1~周二、三、四。|Tuesday, Wednesday, Thursday.
红盒比蓝盒重，绿盒比红盒重。最重？|Red heavier than blue; green heavier than red. Heaviest?~蓝|Blue~红|Red~绿|Green~2~绿 > 红 > 蓝。|Green > red > blue.
镜像密码要求将 731 反序。|Mirror lock asks to reverse 731.~137~317~713~0~倒序。|Reverse order.
最后一道门：有 6 把钥匙，用了 4 把，剩几把？|Six keys, four used. How many left?~1~2~3~1~6−4=2。|6−4=2.`)},
{id:'salary',icon:'💼',name:pair('工资谈判游戏|The Salary Game'),kind:'salary',tag:pair('谈判模拟|Negotiation'),intro:pair('虚构 Offer：$100k，关系与灵活度均为10。数字只是游戏规则，不代表真实市场。|Fictional $100k offer, rapport and flexibility at 10. Game numbers are not market estimates.'),stats:pair('薪资($k),关系,灵活度|Salary ($k),Rapport,Flexibility'),start:[100,10,10],q:sim(`HR问你的期望。|HR asks expectations.~给有依据的区间|Give supported range~只报最低价|Give minimum~报极高数字|Give extreme figure~5,1,0~0,1,0~8,-3,-1
HR说预算有限。|HR says budget is limited.~问总包结构|Ask total comp~立即接受|Accept now~要求重新审批|Request review~2,2,2~0,1,-1~5,-1,-2
对方问为什么值得更多。|Why are you worth more?~举具体成果|Give concrete outcomes~说生活成本高|Cite living costs~拿虚构offer施压|Invent competing offer~4,2,0~1,0,0~3,-5,-2
基础薪资遇到上限。|Base hits a cap.~谈签字费|Discuss sign-on~只坚持base|Insist on base~换取额外假期|Trade for PTO~2,1,1~4,-2,-2~0,1,3
Hiring manager 支持你。|Hiring manager supports you.~请他说明岗位价值|Ask for role-value support~绕过HR施压|Bypass HR~不利用支持|Ignore support~4,2,0~3,-3,-1~0,0,1
HR要当天答复。|HR wants same-day decision.~请求合理考虑时间|Ask reasonable time~立即答应|Accept immediately~威胁离开|Threaten walkout~1,1,2~0,1,-2~3,-3,-2
岗位范围扩大。|Role scope expands.~重新讨论薪资|Revisit pay~要求明确title|Clarify title~不提变化|Ignore change~5,1,-1~1,1,2~0,0,-1
奖金规则不清楚。|Bonus terms unclear.~要求书面条款|Ask written terms~假设一定拿到|Assume payout~放弃奖金谈判|Drop bonus talk~1,2,2~0,0,-3~0,1,0
最终还有一次调整机会。|One final adjustment available.~提出单一优先项|State one priority~要求所有福利|Demand everything~接受当前方案|Accept current~3,1,0~6,-4,-3~0,2,0
签署前。|Before signing.~核对书面offer|Check written offer~口头接受即可|Verbal is enough~要求额外一次审查|Request another review~0,2,2~0,0,-2~1,-1,1`)},
{id:'power',icon:'♟️',name:pair('办公室权力地图|The Power Map'),kind:'quiz',tag:pair('关系推理|Network logic'),intro:pair('虚构组织：Ava管预算，Ben管技术，Chen管风险，Dina管交付。根据证据找对人。|Fictional org: Ava owns budget, Ben technology, Chen risk, Dina delivery. Route decisions using evidence.'),q:quiz(`新增预算谁批准？|Who approves extra budget?~Ava~Ben~Dina~0~Ava掌握预算。|Ava owns budget.
架构方案需要确认。|Architecture needs confirmation.~Dina~Ben~Ava~1~Ben负责技术。|Ben owns technology.
风险例外必须审查。|Risk exception needs review.~Ben~Dina~Chen~2~Chen负责风险审查。|Chen owns risk review.
发布日期需要调整。|Launch date needs adjustment.~Dina~Ava~Chen~0~Dina负责交付计划。|Dina owns delivery plan.
Ben说方案可行，但需要钱。下一位？|Ben confirms feasibility but needs funding. Next?~Chen~Ava~Dina~1~资金需要预算方确认。|Funding needs budget approval.
Ava批准资金，Chen发现重大风险。应该？|Ava funds it; Chen finds major risk. What next?~直接上线|Launch~忽略风险|Ignore risk~协调风险审查与上线条件|Align risk review and launch criteria~2~预算批准不代表风险通过。|Funding is not risk approval.
Dina说日期已定，但技术尚未验证。先找？|Dina sets date; tech unverified. First contact?~Ben~Ava~Chen~0~确认技术准备度。|Confirm technical readiness.
某人经常发通知，但没有审批权。其角色？|Someone sends updates but cannot approve. Role?~最终决策者|Final decision maker~信息协调者|Information coordinator~预算负责人|Budget owner~1~信息流和决策权不同。|Information and authority differ.
两位负责人意见冲突，规则不明。怎么办？|Two owners disagree; rules unclear. What now?~找最资深的人随意决定|Ask oldest person to decide~自己拍板|Decide alone~确认正式升级路径|Clarify escalation path~2~先确认决策权限。|Clarify decision rights.
准备高层汇报的最佳结构？|Best executive update structure?~决策事项、选项、owner、期限|Decision, options, owner, deadline~所有会议记录|All meeting notes~只报绿灯|Only green status~0~让决策者看到行动路径。|Show the action path.`)},
{id:'battery',icon:'🔋',name:pair('打工人电量测试|Social Battery'),kind:'resource',tag:pair('日常模拟|Daily simulation'),intro:pair('选择你想怎么度过一天。游戏电量不是心理评估。|Choose how to spend your day. Game battery is not a psychological assessment.'),stats:pair('电量,连接感,专注|Energy,Connection,Focus'),start:[12,5,5],q:sim(`通勤路上。|On the commute.~听音乐|Listen to music~与同事聊天|Chat with coworker~查邮件|Check email~2,0,1~-1,2,0~-2,0,1
抵达办公室。|Arrive at office.~喝咖啡独处|Coffee alone~打招呼|Say hello~直接开始|Start working~2,0,1~0,2,0~0,0,2
上午有大组会。|Large meeting.~主动发言|Speak up~专注听|Listen~会后发想法|Send thoughts later~-2,2,0~-1,0,1~0,1,2
同事邀请午餐。|Lunch invitation.~一起吃|Join~短暂参加|Join briefly~独自吃|Eat alone~-2,3,0~0,2,0~2,0,1
收到突发任务。|Unexpected task.~分步骤处理|Break into steps~找同伴讨论|Discuss together~先休息五分钟|Pause briefly~-1,0,3~-1,2,1~2,0,0
下午有空档。|Afternoon gap.~散步|Walk~深度工作|Deep work~社交|Socialize~3,0,0~-1,0,3~-1,3,0
团队有庆祝活动。|Team celebration.~全程参与|Stay throughout~露个面|Drop by~发祝福|Send congratulations~-3,4,0~-1,2,0~1,1,0
有人需要帮助。|Someone needs help.~一起解决|Solve together~约明天|Schedule tomorrow~分享资料|Share resources~-2,3,1~1,0,1~0,1,2
下班前收到新消息。|New message before leaving.~立即回答|Reply now~设置明天提醒|Set tomorrow reminder~先确认紧急性|Check urgency~-2,1,0~1,0,1~0,1,1
回家后。|After work.~安静充电|Quiet recharge~和朋友联系|Contact friends~做喜欢的项目|Personal project~3,0,1~0,3,0~1,0,3`)},
{id:'interview',icon:'🎙️',name:pair('你能通过这场面试吗？|The Interview Room'),kind:'resource',tag:pair('面试模拟|Interview'),intro:pair('虚构岗位面试，关注证据、表达和岗位匹配。|Fictional interview: evidence, communication and role fit.'),stats:pair('证据,表达,匹配|Evidence,Clarity,Fit'),start:[5,5,5],q:sim(`介绍一下你自己。|Tell me about yourself.~概括相关经验|Summarize relevant experience~讲全部履历|Recite full resume~只谈兴趣|Only hobbies~2,3,2~2,-1,0~0,1,-1
为什么想加入？|Why this company?~连接岗位与目标|Connect role and goals~只谈薪资|Only salary~泛泛称赞|Generic praise~1,2,3~0,1,0~0,0,-1
描述一次冲突。|Describe a conflict.~说明事实行动结果|Facts, action, outcome~批评同事|Blame coworker~说从无冲突|Claim none~3,2,1~0,-2,-1~-2,0,-1
你的弱点？|Your weakness?~真实改进例子|Real improvement example~完美主义模板|Perfectionism cliché~否认弱点|Deny weakness~2,2,2~0,1,0~-1,-1,-2
项目没成功怎么办？|Tell me about failure.~说明学到什么|Explain learning~解释全是外因|Only external causes~不回答|Avoid question~3,2,1~1,-2,0~-2,-1,-1
面试官质疑你的数据。|Interviewer challenges a metric.~解释来源与局限|Explain source and limits~坚持不解释|Insist without explanation~编造细节|Invent details~3,2,1~0,-2,0~-4,-2,-2
遇到不熟悉的领域。|Unfamiliar domain.~说学习路径|Describe learning plan~假装熟悉|Pretend expertise~说无法做|Say cannot do~2,2,2~-3,0,-2~0,-1,-2
如何安排优先级？|How do you prioritize?~风险、影响、依赖|Risk, impact, dependencies~先做容易的|Easy tasks first~全部同时|Everything at once~2,2,2~0,0,-1~0,-2,-1
你有什么问题？|Questions for us?~问成功标准与团队|Ask success criteria and team~问假期安排|Ask PTO~没有问题|No questions~1,2,3~0,1,0~0,-1,-1
结束前补充什么？|Anything to add?~总结最相关价值|Summarize relevant value~重复所有答案|Repeat everything~简单致谢|Thank them~2,2,2~1,-2,0~0,2,0`)},
{id:'ai',icon:'🤖',name:pair('AI 还是同事写的？|Human or AI?'),kind:'quiz',tag:pair('编辑挑战|Editing challenge'),intro:pair('文字风格不能可靠识别作者。本游戏改为判断哪段最适合真实职场沟通。|Style cannot reliably identify authorship. This game tests which wording best fits workplace communication.'),q:quiz(`催周报：哪句最清楚？|Reminder: which is clearest?~Please send the report by 3 PM today.~Kindly facilitate timely alignment.~Just checking in on things.~0~明确交付物与期限。|Clear deliverable and deadline.
汇报延期：哪句最有用？|Delay update: most useful?~There are various challenges.~Testing is delayed two days; revised target is Friday.~We remain committed to excellence.~1~给出具体影响。|State concrete impact.
请求决策：选一句。|Decision request: choose one.~Thoughts?~Let's align further.~Approve option B by Tuesday to keep launch on track.~2~提出决策与时间。|Specify decision and timing.
回复收到文件。|Acknowledge file receipt.~Thanks, I received it and will review by noon.~I acknowledge the transmission of the deliverable.~Okay maybe.~0~自然且给出下一步。|Natural with next step.
指出错误。|Flag an error.~This is completely wrong.~The total excludes March; can we update the calculation?~There may be potential opportunities.~1~指出具体问题。|Identify specific issue.
总结会议。|Summarize a meeting.~Great conversation with synergy.~Meeting took 45 minutes.~We agreed to pilot in May; Lee owns the plan.~2~结果、owner、时间。|Outcome, owner, timing.
拒绝会议。|Decline a meeting.~I have a deadline then; can you send the decision notes?~I am disinclined to participate.~No.~0~提供背景和替代方案。|Context and alternative.
问项目状态。|Ask project status.~Any update on everything?~Is testing on track for Thursday? Any blockers?~Kindly provide a holistic overview.~1~针对性问题。|Targeted questions.
给高层风险提醒。|Flag risk to executives.~We have risks.~Everything is fine for now.~Data validation is incomplete; launch may slip one week.~2~事实与影响。|Fact and impact.
写感谢。|Say thanks.~Thanks for finding the duplicate records before launch.~Your invaluable contributions are truly appreciated.~Thanks for stuff.~0~具体贡献更有意义。|Specific contribution matters.`)}];
