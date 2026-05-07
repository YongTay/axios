import React, { useState } from 'react';
import { Calculator as CalculatorIcon, Fuel, Car, Coins, Trash2 } from 'lucide-react';
import { useStore } from '../store/useStore';
import { CalculationRecord, CalculationInput } from '../types';

const CalculatorPage: React.FC = () => {
  const { fuelPresets, carPresets, addRecord } = useStore();
  
  const [input, setInput] = useState<CalculationInput>({
    distance: 0,
    fuelConsumption: 8,
    fuelPrice: 7.5,
    isHighway: false,
    highwayFee: 0,
    parkingFee: 0,
    notes: '',
  });
  
  const [result, setResult] = useState<CalculationRecord | null>(null);

  const handleCalculate = () => {
    const fuelCost = (input.distance / 100) * input.fuelConsumption * input.fuelPrice;
    const totalCost = fuelCost + (input.isHighway ? input.highwayFee : 0) + input.parkingFee;

    const record: CalculationRecord = {
      id: Date.now().toString(),
      date: new Date().toISOString(),
      distance: input.distance,
      fuelConsumption: input.fuelConsumption,
      fuelPrice: input.fuelPrice,
      isHighway: input.isHighway,
      highwayFee: input.isHighway ? input.highwayFee : 0,
      parkingFee: input.parkingFee,
      totalCost: totalCost,
      fuelCost: fuelCost,
      notes: input.notes,
    };

    setResult(record);
  };

  const handleSave = () => {
    if (result) {
      addRecord(result);
      setResult(null);
      setInput({
        distance: 0,
        fuelConsumption: 8,
        fuelPrice: 7.5,
        isHighway: false,
        highwayFee: 0,
        parkingFee: 0,
        notes: '',
      });
    }
  };

  const handleReset = () => {
    setInput({
      distance: 0,
      fuelConsumption: 8,
      fuelPrice: 7.5,
      isHighway: false,
      highwayFee: 0,
      parkingFee: 0,
      notes: '',
    });
    setResult(null);
  };

  const selectFuelPreset = (preset: typeof fuelPresets[0]) => {
    setInput({ ...input, fuelPrice: preset.price });
  };

  const selectCarPreset = (preset: typeof carPresets[0]) => {
    setInput({ ...input, fuelConsumption: preset.consumption });
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-24">
      <div className="max-w-md mx-auto p-4">
        <div className="bg-white rounded-2xl shadow-sm p-6 mb-4">
          <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
            <CalculatorIcon className="w-6 h-6 text-blue-600" />
            费用计算
          </h2>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                行驶里程（公里）
              </label>
              <input
                type="number"
                value={input.distance || ''}
                onChange={(e) => setInput({ ...input, distance: Number(e.target.value) })}
                placeholder="请输入里程"
                className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                <Car className="w-4 h-4 inline mr-1" />
                油耗（升/百公里）
              </label>
              <input
                type="number"
                step="0.1"
                value={input.fuelConsumption || ''}
                onChange={(e) => setInput({ ...input, fuelConsumption: Number(e.target.value) })}
                placeholder="例如：8"
                className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg"
              />
              <div className="flex flex-wrap gap-2 mt-2">
                {carPresets.map((preset) => (
                  <button
                    key={preset.id}
                    onClick={() => selectCarPreset(preset)}
                    className={`px-3 py-1 rounded-lg text-sm transition-all ${
                      input.fuelConsumption === preset.consumption
                        ? 'bg-blue-600 text-white'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {preset.name}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                <Fuel className="w-4 h-4 inline mr-1" />
                油价（元/升）
              </label>
              <input
                type="number"
                step="0.01"
                value={input.fuelPrice || ''}
                onChange={(e) => setInput({ ...input, fuelPrice: Number(e.target.value) })}
                placeholder="例如：7.5"
                className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg"
              />
              <div className="flex flex-wrap gap-2 mt-2">
                {fuelPresets.map((preset) => (
                  <button
                    key={preset.id}
                    onClick={() => selectFuelPreset(preset)}
                    className={`px-3 py-1 rounded-lg text-sm transition-all ${
                      input.fuelPrice === preset.price
                        ? 'bg-blue-600 text-white'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {preset.name}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                路线类型
              </label>
              <div className="flex gap-2">
                <button
                  onClick={() => setInput({ ...input, isHighway: false })}
                  className={`flex-1 py-3 px-4 rounded-xl font-medium transition-all ${
                    !input.isHighway
                      ? 'bg-green-600 text-white shadow-md'
                      : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  普通道路
                </button>
                <button
                  onClick={() => setInput({ ...input, isHighway: true })}
                  className={`flex-1 py-3 px-4 rounded-xl font-medium transition-all ${
                    input.isHighway
                      ? 'bg-blue-600 text-white shadow-md'
                      : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  高速公路
                </button>
              </div>
            </div>

            {input.isHighway && (
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  高速费用（元）
                </label>
                <input
                  type="number"
                  value={input.highwayFee || ''}
                  onChange={(e) => setInput({ ...input, highwayFee: Number(e.target.value) })}
                  placeholder="请输入高速费用"
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg"
                />
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                停车费用（元）
              </label>
              <input
                type="number"
                value={input.parkingFee || ''}
                onChange={(e) => setInput({ ...input, parkingFee: Number(e.target.value) })}
                placeholder="请输入停车费用"
                className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                备注（可选）
              </label>
              <input
                type="text"
                value={input.notes}
                onChange={(e) => setInput({ ...input, notes: e.target.value })}
                placeholder="添加备注信息"
                className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>

          <div className="flex gap-3 mt-6">
            <button
              onClick={handleReset}
              className="flex-1 py-3 px-4 rounded-xl font-medium bg-slate-100 text-slate-600 hover:bg-slate-200 transition-all flex items-center justify-center gap-2"
            >
              <Trash2 className="w-4 h-4" />
              重置
            </button>
            <button
              onClick={handleCalculate}
              className="flex-1 py-3 px-4 rounded-xl font-medium bg-blue-600 text-white hover:bg-blue-700 shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2"
            >
              <CalculatorIcon className="w-4 h-4" />
              计算费用
            </button>
          </div>
        </div>

        {result && (
          <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl shadow-xl p-6 text-white">
            <h3 className="text-lg font-medium mb-4 opacity-90">计算结果</h3>
            
            <div className="space-y-3 mb-6">
              <div className="flex justify-between items-center py-2 border-b border-blue-400/30">
                <span className="text-blue-100">油费</span>
                <span className="font-mono text-lg">
                  <Coins className="w-4 h-4 inline mr-1" />
                  ¥{result.fuelCost.toFixed(2)}
                </span>
              </div>
              {result.isHighway && (
                <div className="flex justify-between items-center py-2 border-b border-blue-400/30">
                  <span className="text-blue-100">高速费</span>
                  <span className="font-mono text-lg">
                    <Coins className="w-4 h-4 inline mr-1" />
                    ¥{result.highwayFee.toFixed(2)}
                  </span>
                </div>
              )}
              {result.parkingFee > 0 && (
                <div className="flex justify-between items-center py-2 border-b border-blue-400/30">
                  <span className="text-blue-100">停车费</span>
                  <span className="font-mono text-lg">
                    <Coins className="w-4 h-4 inline mr-1" />
                    ¥{result.parkingFee.toFixed(2)}
                  </span>
                </div>
              )}
              <div className="flex justify-between items-center py-3 pt-4">
                <span className="text-xl font-bold">总费用</span>
                <span className="text-3xl font-mono font-bold">
                  ¥{result.totalCost.toFixed(2)}
                </span>
              </div>
            </div>

            <button
              onClick={handleSave}
              className="w-full py-3 px-4 rounded-xl font-medium bg-white/20 hover:bg-white/30 transition-all"
            >
              保存到历史记录
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CalculatorPage;
