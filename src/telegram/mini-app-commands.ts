import { Bot, InlineKeyboard } from "grammy";
import type { TelegramAccountConfig } from "../config/types.telegram.js";
import type { RuntimeEnv } from "../runtime.js";
import { withTelegramApiErrorLogging } from "./api-logging.js";

type RegisterMiniAppCommandsParams = {
  bot: Bot;
  telegramCfg: TelegramAccountConfig;
  runtime: RuntimeEnv;
};

export const registerMiniAppCommands = ({
  bot,
  telegramCfg,
  runtime,
}: RegisterMiniAppCommandsParams) => {
  const miniApps = telegramCfg.miniApps;
  if (!miniApps) {
    return;
  }

  const apps = [
    { command: "learning", url: miniApps.learning, label: "Open Learning App" },
    { command: "strategy", url: miniApps.strategy, label: "Open Strategy App" },
    { command: "guide", url: miniApps.guide, label: "Open Guide App" },
  ];

  for (const app of apps) {
    if (app.url) {
      bot.command(app.command, async (ctx) => {
        const keyboard = new InlineKeyboard().webApp(app.label, app.url!);
        await withTelegramApiErrorLogging({
          operation: "sendMessage",
          runtime,
          fn: () =>
            ctx.reply(`Click below to open the ${app.command} app:`, {
              reply_markup: keyboard,
            }),
        });
      });
    }
  }
};
