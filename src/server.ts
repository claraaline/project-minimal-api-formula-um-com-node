
import fastify from "fastify";
import cors from "@fastify/cors";

const server = fastify({ logger: true });
server.register(cors, {
    origin: "*",
    });
const teams = [
  { id: 1, name: "McLaren", base: "Woking, Reino Unido" },
  { id: 2, name: "Mercedes", base: "Brackley, Reino Unido" },
  { id: 3, name: "Red Bull Racing", base: "Milton Keynes, Reino Unido" }
];
const drivers = [
  { id: 1, name: "Max", team: "Red Bull Racing" },
  { id: 2, name: "leewuis", team: "ferrarri" },
  { id: 3, name: "Lando Norris", team: "McLaren" }
];
server.get("/teams", async (request, reply) => {
  reply.type("application/json").code(200);
  return { teams };
});

server.get("/drivers", async (request, reply) => {
  reply.type("application/json").code(200);
 return { drivers };
   
  
});
interface DriverParams {
    id: string;
}

server.get<{ Params: DriverParams }>("/drivers/:id", async (request, reply) => {
  const id = parseInt(request.params.id);
  const driver = drivers.find((d) => d.id === id);

  if (!driver) { // ✅ agora correto
    reply.type("application/json").code(404);
    return { message: "Driver not found" };
  }

  reply.type("application/json").code(200);
  return { driver };
});



// ✅ AGORA FORA DAS ROTAS
server.listen({ port: 3333 }, () => {
  console.log("Server is running on port 3333");
});