import { Telegraf, Markup } from "telegraf";
import axios from "axios";
import dotenv from "dotenv";

dotenv.config();
let bot_token = process.env.BOT_TOKEN;
const bot = new Telegraf(bot_token);

bot.start((ctx) => {
  ctx.reply(
    "Assalomu aleykum, xush kelibsiz!",
    Markup.keyboard([["Kategory"], ["Product"]]).resize(true),
  );
});

bot.launch();

let category = []

bot.hears("Kategory", async (ctx) => {
  try {
    let res = await axios("https://gw-92-production.up.railway.app/api/v1/category");
    category = res.data.allCategory;

     let text = category
       .map((value, index) => {
         return `${index + 1}. Category nomi: ${value.title}
Category description: ${value.desc}`;
       })
       .join("\n\n");

     await ctx.reply(
       `${text}\n\nKategoriya bo'yicha qidiruv:`,
       Markup.inlineKeyboard([
         [Markup.button.callback("Kategoriya qidiruv", "category_search")],
       ]),
     );
  } catch (err) {
    console.log(err);
    ctx.reply("Xatolik yuz berdi");
  }
});


bot.action("category_search", async (ctx) => {
  ctx.reply("Qidirmoqchi bo'gan kategoryiyaniznni nomi yozing....",) 
});


bot.on("text",async (ctx) => {
  let title = ctx.message.text;
  
  let res = category.find((value) => {
    console.log(value.title == title);
    
   return value.title == title;
  })
  console.log(res);
  

  ctx.reply(`Title:${res.title}, desc:${res.desc}`)
  
})