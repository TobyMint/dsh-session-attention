/**
 * dsh-session-attention host 半 —— 监听会话事件，把「agent 完成一轮 / 提问 /
 * 需要审批」变成提醒事件，并维护多会话活动快照；两者都经 SSE 推给浏览器。
 * 本模块与个人待办完全独立（待办在 dsh-todo-reminder）。host 半只依赖 node: 内置模块。
 * @module dsh-session-attention
 */
/** host 上下文最小接口（webServer / on / effect 由 cordis 注入）。 */
export interface AttentionHostContext {
    webServer: {
        register(route: {
            kind: 'exact' | 'prefix';
            path: string;
            handler: unknown;
        }): () => void;
    };
    effect(fn: () => (() => void) | void, label?: string): () => void;
    on(event: string, listener: (...args: unknown[]) => void): () => void;
    /** 可选服务取用（connection 等）；老宿主没有该方法时整段降级。 */
    get?: <T>(name: string) => T | undefined;
}
/** 稳定的 cordis 插件名（与 cordis.patch.yml insert id 一致）。 */
export declare const name = "session-attention";
/** host 半需要的注入服务。 */
export declare const inject: string[];
/**
 * host 装配：创建服务与两个发布源、注册路由、监听会话事件。
 *
 * 不向 systemPrompt 注入任何公告：提醒是纯 GUI 侧能力，agent 不需要知道它存在，
 * 每轮往上下文里塞一段插件自述只会白烧 token、并干扰模型对用户指令的理解。
 * @param ctx - host 上下文（webServer 已注入）。
 */
export declare function apply(ctx: AttentionHostContext): void;
export { AttentionService } from './service.js';
export type { SettingsPatch } from './service.js';
export type { AttentionEvent, AttentionModuleSettings, AttentionSettings, AttentionState, BallSettings, SessionActivity } from './types.js';
