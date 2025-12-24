'use client'

import React from 'react'
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Link from 'next/link'
import Image from 'next/image'
import { properties } from '@/lib/properties-data'
import { Building2 } from 'lucide-react'

export default function PropertiesPage() {
  return (
    <div className="min-h-screen bg-[#0B1120] text-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Page Header with 3D Effect */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-700 shadow-lg shadow-blue-500/30 mb-4">
            <Building2 className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-4xl font-bold mb-4 text-white bg-gradient-to-r from-white via-blue-100 to-white bg-clip-text">
            Available Properties
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Explore our curated selection of premium real estate investments with blockchain-powered fractional ownership
          </p>
        </div>

        {/* Properties Grid with 3D Cards */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {properties.map((property) => (
            <div
              key={property.id}
              className="group perspective-1000"
            >
              <Card className="relative overflow-hidden bg-gradient-to-br from-gray-800/80 to-gray-900/80 border-gray-700/50 backdrop-blur-xl transform transition-all duration-500 hover:scale-[1.02] hover:-translate-y-2 hover:shadow-2xl hover:shadow-blue-500/20 hover:border-blue-500/30">
                {/* Glassmorphism Overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />
                
                {/* 3D Building Badge */}
                <div className="absolute top-4 right-4 z-10">
                  <div className="flex items-center gap-1 px-3 py-1.5 bg-blue-600/90 backdrop-blur-sm rounded-full shadow-lg shadow-blue-600/30 transform transition-transform group-hover:scale-110">
                    <Building2 className="h-3.5 w-3.5 text-white" />
                    <span className="text-xs font-semibold text-white">Premium</span>
                  </div>
                </div>

                {/* Property Image with Hover Effect */}
                <div className="relative h-56 overflow-hidden">
                  <Image
                    src={property.image}
                    alt={property.title}
                    width={400}
                    height={224}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent opacity-60" />
                </div>

                <CardContent className="relative p-6">
                  {/* Property Title */}
                  <h3 className="text-xl font-bold text-white mb-2 transition-colors group-hover:text-blue-400">
                    {property.title}
                  </h3>
                  
                  {/* Location */}
                  <p className="text-sm text-gray-400 flex items-center gap-1 mb-4">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    {property.location}
                  </p>

                  {/* Price & ROI with 3D Effect */}
                  <div className="flex justify-between items-center p-4 rounded-xl bg-gradient-to-r from-gray-800/50 to-gray-700/50 border border-gray-600/30 mb-4">
                    <div>
                      <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Price</p>
                      <span className="text-lg font-bold text-transparent bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text">
                        ${property.price.toLocaleString()}
                      </span>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Expected ROI</p>
                      <span className="text-lg font-bold text-emerald-400">{property.roi}%</span>
                    </div>
                  </div>

                  {/* CTA Button with Glow */}
                  <Link href={`/property/${property.id}`}>
                    <Button className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 text-white font-semibold py-3 rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/30 transform hover:-translate-y-0.5">
                      View Details
                      <svg className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { label: "Properties Available", value: properties.length.toString(), icon: "🏠" },
            { label: "Average ROI", value: `${(properties.reduce((acc, p) => acc + p.roi, 0) / properties.length).toFixed(1)}%`, icon: "📈" },
            { label: "Total Value", value: `$${(properties.reduce((acc, p) => acc + p.price, 0) / 1000000).toFixed(1)}M`, icon: "💰" },
            { label: "Active Investors", value: "2,500+", icon: "👥" },
          ].map((stat, index) => (
            <div key={index} className="text-center p-6 rounded-2xl bg-gradient-to-br from-gray-800/50 to-gray-900/50 border border-gray-700/30 backdrop-blur-sm hover:border-blue-500/30 transition-colors">
              <span className="text-3xl mb-2 block">{stat.icon}</span>
              <p className="text-2xl font-bold text-white mb-1">{stat.value}</p>
              <p className="text-sm text-gray-400">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}