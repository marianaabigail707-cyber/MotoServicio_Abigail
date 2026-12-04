import { useState } from "react";
import { useApi } from "../../Hooks/useApi";
import { getOrders } from "../../api/orders";
import Loading from "../../Components/Loading";

function List() {
  const { data: orders, error, loading } = useApi(getOrders, []);

  const safeOrders = Array.isArray(orders) ? orders : [];
  const listEstatus: string[] = [
    ...new Set(safeOrders.map((x) => x.estado).filter(Boolean)),
  ];

  const [estatus, setEstatus] = useState("");

  const filteredOrders = estatus
    ? safeOrders.filter((order) => order.estado === estatus)
    : safeOrders;

  return (
    <section className="flex flex-col gap-3">
      <div className="flex items-center justify-between px-1">
        <h2 className="text-sm font-bold text-on-surface">
          Pedidos Registrados
        </h2>

        <select
          value={estatus}
          onChange={(t) => setEstatus(t.target.value)}
          className="w-full h-11 px-3.5 rounded-xl border border-border-subtle bg-surface text-sm text-on-surface focus:outline-none focus:border-primary focus:bg-white transition-all"
          id="productType"
        >
          <option value="">Todos</option>
          {listEstatus.map((x) => (
            <option key={x} value={x}>
              {x}
            </option>
          ))}
        </select>
      </div>

      {!loading && error && (
        <p className="text-sm text-red-600 px-1">
          No se pudieron cargar los pedidos
        </p>
      )}

      {loading ? (
        <Loading />
      ) : (
        <div className="flex flex-col gap-2.5" id="orderList">
          {filteredOrders.map((item) => {
            const origen =
              item.displayNameOrigen || item.direccion_origen || "Sin origen";
            const destino =
              item.displayNameDestino || item.direccion_destino || "Sin destino";

            return (
              <article
                className="bg-surface-container-lowest rounded-xl p-4 border border-border-subtle shadow-sm flex flex-col gap-2"
                key={item.id}
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-on-surface">
                    {item.cliente}
                  </span>
                  <span className="text-sm font-bold text-primary">
                    ${Number(item.precio ?? 0).toFixed(2)}
                  </span>
                </div>

                <div className="flex items-center gap-2 text-xs text-secondary">
                  <span className="px-2 py-0.5 rounded bg-surface-container-low text-on-surface font-medium">
                    {item.categoria}
                  </span>
                  {item.estado && (
                    <span className="px-2 py-0.5 rounded bg-surface-container-low text-secondary font-medium">
                      {item.estado}
                    </span>
                  )}
                </div>

                <div className="flex flex-col gap-1 text-xs text-secondary">
                  <span className="truncate">
                    <strong className="text-on-surface font-semibold">
                      Origen:
                    </strong>{" "}
                    {origen}
                  </span>
                  <span className="truncate">
                    <strong className="text-on-surface font-semibold">
                      Destino:
                    </strong>{" "}
                    {destino}
                  </span>
                </div>

                {item.descripcion && (
                  <p className="text-xs text-secondary">{item.descripcion}</p>
                )}
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}

export default List;